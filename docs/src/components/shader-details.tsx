'use client';

import { useState, type ReactNode } from 'react';
import { ShaderDef, ParamOption, ParamDef } from '../shader-defs/shader-def-types';
import { CopyButton } from './copy-button';
import { hslToHex, toHsla } from '@/helpers/color-utils';
import { commonParams, htmlInCanvasParams } from '@/shader-defs/common-param-def';
import { highlightJsx, highlightCss } from '@/helpers/highlight-code';
import { demoButtonClassName } from '@/helpers/html-in-canvas-page';
import { getRunnableExample, getRunnableExampleParts, removeJsxHandlers } from '@/helpers/runnable-example';

function NumberRange({ param }: { param: ParamDef }) {
  const { min, max, recommendedRange } = param;
  const limit =
    min !== undefined && max !== undefined ? (
      <>
        <span className="font-mono">{min}</span> to <span className="font-mono">{max}</span>
      </>
    ) : min !== undefined ? (
      <>
        ≥ <span className="font-mono">{min}</span>
      </>
    ) : max !== undefined ? (
      <>
        ≤ <span className="font-mono">{max}</span>
      </>
    ) : (
      'any number'
    );

  return (
    <>
      <span className="whitespace-nowrap">{limit}</span>
      {param.step === 1 && ' (integer)'}
      {recommendedRange && (
        <span className="block whitespace-nowrap text-current/60">
          recommended <span className="font-mono">{recommendedRange[0]}</span> to{' '}
          <span className="font-mono">{recommendedRange[1]}</span>
        </span>
      )}
    </>
  );
}

const formatJsxAttribute = (key: string, value: unknown, maxDecimals = 2): string => {
  if (value === true) {
    return key;
  }
  if (value === false) {
    return `${key}={false}`;
  }
  if (typeof value === 'string') {
    return `${key}="${value}"`;
  }
  if (typeof value === 'number') {
    const formattedNumber = Number.isInteger(value) ? value : parseFloat(value.toFixed(maxDecimals));
    return `${key}={${formattedNumber}}`;
  }
  if (Array.isArray(value)) {
    return `${key}={[${value.map((v) => JSON.stringify(v)).join(', ')}]}`;
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value).map(
      ([name, entry]) => `${name}: ${JSON.stringify(entry).replace(/"/g, "'")}`
    );
    return entries.length > 0 ? `${key}={{ ${entries.join(', ')} }}` : `${key}={{}}`;
  }

  return `${key}={${JSON.stringify(value)}}`;
};

function PropsTable({ params }: { params: ParamDef[] }) {
  return (
    <table className="w-full text-base">
      <thead>
        <tr className="bg-backplate-2">
          <th className="px-16 py-12 text-left align-top font-medium lowercase">Name</th>
          <th className="px-16 py-12 text-left align-top font-medium lowercase">Description</th>
          <th className="px-16 py-12 text-left align-top font-medium lowercase">Type</th>
          <th className="px-16 py-12 text-left align-top font-medium lowercase">Values</th>
        </tr>
      </thead>
      <tbody>
        {params.map((param) => (
          // The approach for column sizing and alignment is that description is w-full,
          // and everything else has a min width to not be crushed by the description
          <tr key={param.name} className="border-table-border not-last:border-b">
            {/* "noiseFrequency" is the longest name (116px + 32px padding = 148px)
             We go a little smaller on mobile to have less whitespace ("maxPixelCount" = 140px) */}
            <td className="min-w-140 px-16 py-12 align-top font-medium sm:min-w-148">{param.name}</td>

            <td className="w-full min-w-240 px-16 py-12 align-top text-pretty text-current/70">{param.description}</td>

            {/* "number | string" is the longest most common type (118px + 32px padding = 150px)
            There are a few "HTMLImageElement | string ", which are purposely not aligned because too wide */}
            <td className="min-w-150 px-16 py-12 align-top text-sm whitespace-nowrap text-current/70">
              <code>{param.type}</code>
            </td>

            <td className="min-w-240 px-16 py-12 align-top text-sm text-current/70">
              {param.options && param.options.length > 0 ? (
                typeof param.options[0] === 'string' ? (
                  <div className="flex flex-wrap text-pretty">
                    {(param.options as string[]).map((option) => (
                      <span
                        key={option}
                        className={param.type === 'boolean' || param.type === 'enum' ? 'whitespace-nowrap' : ''}
                      >
                        {<span className="text-stone-400 mx-4"> | </span>}
                        <code className="font-mono">{param.type === 'enum' ? `"${option}"` : option}</code>
                      </span>
                    ))}
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {(param.options as ParamOption[]).map((option) => (
                      <li key={option.name}>
                        <code className="font-mono">{param.type === 'enum' ? `"${option.name}"` : option.name}</code>{' '}
                        <span className="text-stone-400">-</span> {option.description}
                      </li>
                    ))}
                  </ul>
                )
              ) : param.min !== undefined || param.max !== undefined || param.recommendedRange ? (
                <NumberRange param={param} />
              ) : param.isColor ? (
                <span className="whitespace-nowrap">Hex, RGB, or HSL color</span>
              ) : param.name === 'image' ? (
                <span className="whitespace-nowrap">Image object or URL</span>
              ) : (
                <span className="text-current/40">—</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface ShaderCodeProps {
  shaderDef: ShaderDef;
  currentParams: Record<string, unknown>;
  codeSampleImageName?: string;
  /** Live HTML input: the sample is the example file and its stylesheet */
  htmlSample?: { source: string; css: string; defaultParams: Record<string, unknown> };
}

function isDefaultParam(param: ParamDef | undefined, value: unknown, defaultValue: unknown): boolean {
  if (defaultValue === undefined) {
    return false;
  }

  if (param?.isColor) {
    const toHex = (color: unknown) => (typeof color === 'string' ? hslToHex(toHsla(color)) : color);
    const normalize = (colors: unknown) => (Array.isArray(colors) ? colors.map(toHex) : toHex(colors));
    return JSON.stringify(normalize(value)) === JSON.stringify(normalize(defaultValue));
  }

  return JSON.stringify(value) === JSON.stringify(defaultValue);
}

const exampleParamsBlock = /export const params = \{[\s\S]*?\n\};/;

/** Params the example lists stay even at their default value, its own code can read them */
function getSampleParams({ shaderDef, currentParams, htmlSample }: ShaderCodeProps): [string, unknown][] {
  const exampleParams = htmlSample!.source.match(exampleParamsBlock)?.[0] ?? '';
  return Object.entries(currentParams).filter(([key, value]) => {
    const param = shaderDef.params.find((p) => p.name === key);
    const isListedInExample = exampleParams.includes(`\n  ${key}:`);
    return value !== undefined && (isListedInExample || !isDefaultParam(param, value, htmlSample!.defaultParams[key]));
  });
}

/** The shader tag and HTML of the example file with the current Leva values, without the code around them */
function getExampleTagCode(props: ShaderCodeProps): string {
  const { source } = props.htmlSample!;
  const tag = source.match(/( *)<(\w+)\s+\{\.\.\.params\}([\s\S]*?)>\n/);
  if (!tag) {
    return getExampleCode(props);
  }

  const [opening, indent, componentName, tagRest] = tag;
  const html = removeJsxHandlers(
    source
      .slice(tag.index! + opening.length, source.indexOf(`</${componentName}>`))
      .trimEnd()
      .replace(new RegExp(`^ {${indent!.length}}`, 'gm'), '')
  );
  const params = getSampleParams(props).map(([key, value]) => {
    const isColor = props.shaderDef.params.some((p) => p.name === key && p.isColor);
    return formatJsxAttribute(key, isColor ? hslToHex(value as string) : value, 3);
  });
  const literalAttributes = [...tagRest!.matchAll(/\w+=(?:"[^"]*"|\{\{.*?\}\})/g)].map(([attribute]) => attribute);
  const attributes = [...params, ...literalAttributes];

  return `import { ${componentName} } from '@paper-design/shaders-react';

<${componentName}
  ${attributes.join('\n  ')}
>
${html}
</${componentName}>
`;
}

/** The example file with its params block rewritten to the current Leva values */
function getExampleCode(props: ShaderCodeProps): string {
  const { shaderDef, htmlSample } = props;
  const entries = getSampleParams(props).map(([key, value]) => {
    const isColor = shaderDef.params.some((p) => p.name === key && p.isColor);
    if (isColor) return `${key}: '${hslToHex(value as string)}'`;
    if (typeof value === 'string') return `${key}: '${value}'`;
    return `${key}: ${typeof value === 'number' ? parseFloat(value.toFixed(3)) : JSON.stringify(value)}`;
  });
  return htmlSample!.source.replace(exampleParamsBlock, `export const params = { ${entries.join(', ')} };`);
}

function getShaderCode({ shaderDef, currentParams, codeSampleImageName }: ShaderCodeProps): string {
  const componentName = shaderDef.name.replace(/ /g, '');
  const image = codeSampleImageName
    ? `https://shaders.paper.design/${codeSampleImageName}`
    : 'https://paper.design/flowers.webp';
  const hasImageParam = shaderDef.params.some((p) => p.name === 'image');

  const params = Object.entries(currentParams)
    .filter(([key, value]) => {
      // Disabled Leva controls report undefined
      if (value === undefined) {
        return false;
      }
      if (['offsetX', 'offsetY', 'rotation'].includes(key) && value === 0) {
        return false;
      }
      if (key === 'scale' && value === 1) {
        return false;
      }
      return true;
    })
    .map(([key, value]) => {
      const isColor = shaderDef.params.find((p) => p.name === key && p.isColor);
      if (!isColor) {
        return formatJsxAttribute(key, value);
      } else if (typeof value === 'string') {
        return formatJsxAttribute(key, hslToHex(value));
      } else if (Array.isArray(value)) {
        return formatJsxAttribute(
          key,
          value.map((v) => hslToHex(v))
        );
      }
    });

  const attributes = ['width={1280}', 'height={720}', ...(hasImageParam ? [`image="${image}"`] : []), ...params];
  const element = `<${componentName}\n  ${attributes.join('\n  ')}\n/>`;

  return `import { ${componentName} } from '@paper-design/shaders-react';\n\n${element}\n`;
}

function highlightRunnableExample(code: string, css: string): string {
  const parts = getRunnableExampleParts(code, css);
  return `${highlightJsx(parts.start)}\`\n${highlightCss(parts.css)}\n\`;\n\n${highlightJsx(parts.end)}`;
}

/** With fullCode, `code` is a short version: the button reveals the runnable file, the same text Copy gives */
export function CodeSection({
  heading = <h2 className="text-2xl font-medium lowercase">Code</h2>,
  code,
  css,
  fullCode,
}: {
  heading?: ReactNode;
  code: string;
  css?: string;
  fullCode?: string;
}) {
  const [isFullCodeVisible, setIsFullCodeVisible] = useState(false);
  const fullHighlightedCode = fullCode && (css ? highlightRunnableExample(fullCode, css) : highlightJsx(fullCode));
  const highlightedCode = (isFullCodeVisible && fullHighlightedCode) || highlightJsx(code);

  return (
    <section>
      <div className="flex items-center gap-8">
        {heading}
        <CopyButton
          className="-mt-14 -mb-16 size-32 rounded-md outline-0 outline-focus transition-colors hover:bg-backplate-1 focus-visible:outline-2 active:bg-backplate-2 squircle:rounded-lg"
          getText={() => (css ? getRunnableExample(fullCode ?? code, css) : (fullCode ?? code))}
        />
      </div>
      <div className="relative">
        {fullCode && (
          <button
            type="button"
            className={`absolute top-16 right-16 ${demoButtonClassName}`}
            aria-expanded={isFullCodeVisible}
            onClick={() => setIsFullCodeVisible(!isFullCodeVisible)}
          >
            {isFullCodeVisible ? 'hide full code' : 'show full code'}
          </button>
        )}
        {/* The highlighters escape the source, so the markup only holds their own token spans */}
        <pre
          className={`syntax-highlight rounded-xl bg-backplate-1 p-24 break-words whitespace-pre-wrap text-code squircle:rounded-2xl ${fullCode ? 'max-sm:pt-64' : ''}`}
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
      </div>
    </section>
  );
}

export function ShaderDetails({
  shaderDef,
  currentParams,
  notes,
  codeSampleImageName,
  htmlSample,
  showHtmlProps = Boolean(htmlSample),
}: ShaderCodeProps & { notes?: ReactNode; showHtmlProps?: boolean }) {
  const installationCode = 'npm i @paper-design/shaders-react';

  const commonPropNames = Object.keys(commonParams);
  const ownProps = shaderDef.params.filter((p) => !commonPropNames.includes(p.name));
  const shaderProps = showHtmlProps
    ? [
        ...ownProps.map((p) => (p.name === 'image' ? htmlInCanvasParams.children : p)),
        ...htmlInCanvasParams.rest,
      ]
    : ownProps;
  const commonProps = shaderDef.params.filter((p) => commonPropNames.includes(p.name));

  return (
    <div
      // On wide screens the demo buttons hang below the shader, out of the flow, so the details start below them
      className={`mt-24 flex w-full flex-col gap-32 md:mt-40 ${htmlSample ? 'min-[75rem]:mt-80' : ''} [&_a]:link [&>section]:flex [&>section]:flex-col [&>section]:gap-16`}
    >
      <section>
        <div className="flex items-center gap-8">
          <h2 className="text-2xl font-medium lowercase">Installation</h2>
          <CopyButton
            className="-mt-14 -mb-16 size-32 rounded-md outline-0 outline-focus transition-colors hover:bg-backplate-1 focus-visible:outline-2 active:bg-backplate-2 squircle:rounded-lg"
            getText={() => installationCode}
          />
        </div>
        <pre className="w-full rounded-xl bg-backplate-1 p-24 break-words whitespace-pre-wrap text-code squircle:rounded-2xl">
          {installationCode}
        </pre>
      </section>

      <CodeSection
        code={
          htmlSample
            ? getExampleTagCode({ shaderDef, currentParams, htmlSample })
            : getShaderCode({ shaderDef, currentParams, codeSampleImageName })
        }
        css={htmlSample?.css.trim()}
        fullCode={htmlSample && getExampleCode({ shaderDef, currentParams, htmlSample })}
      />

      <section>
        <div className="flex flex-col gap-16">
          <h2 className="text-2xl font-medium lowercase">Shader Props</h2>
          <div className="custom-scrollbar overflow-x-auto rounded-xl bg-backplate-1 squircle:rounded-2xl">
            <PropsTable params={shaderProps} />
          </div>
        </div>
      </section>

      {/* HTML demos draw their children 1:1, so the sizing props that make up most of the common ones don't apply */}
      {!htmlSample && (
        <section>
          <div className="flex flex-col gap-16">
            <h2 className="text-2xl font-medium lowercase">Common Props</h2>
            <div className="custom-scrollbar overflow-x-auto rounded-xl bg-backplate-1 squircle:rounded-2xl">
              <PropsTable params={commonProps} />
            </div>
          </div>
        </section>
      )}

      {shaderDef.description && (
        <section>
          <h2 className="text-2xl font-medium lowercase">Description</h2>
          <p className="text-pretty text-current/70">{shaderDef.description}</p>
        </section>
      )}

      {notes && (
        <section>
          <h2 className="text-2xl font-medium lowercase">Notes</h2>
          <p className="text-pretty text-current/70">{notes}</p>
        </section>
      )}
    </div>
  );
}
