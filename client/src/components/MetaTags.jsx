import { NEXT_OG_TYPES } from "@/lib/metaApi";
import { headHtmlToElements } from "@/lib/headHtml";

// Server components that render the parts of the Meta Admin data that Next.js metadata
// can't express: JSON-LD, tracking scripts / HTML snippets, and non-"name" meta tags.

// U+2028 / U+2029 are valid in JSON but end lines in JavaScript; built from char codes to keep this file ASCII.
const LINE_SEPARATOR = new RegExp(String.fromCharCode(0x2028), "g");
const PARAGRAPH_SEPARATOR = new RegExp(String.fromCharCode(0x2029), "g");

/** JSON that cannot close its surrounding <script> element. */
const safeJson = (value) =>
  JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(LINE_SEPARATOR, "\\u2028")
    .replace(PARAGRAPH_SEPARATOR, "\\u2029");

/** Everything for <head>: extra meta tags, JSON-LD and head scripts. */
export function MetaHead({ data }) {
  const { meta, scripts } = data;
  return (
    <>
      {!NEXT_OG_TYPES.has(meta.openGraph.type) && (
        <meta property="og:type" content={meta.openGraph.type} />
      )}
      {meta.customMeta.map((tag, i) =>
        tag.attribute === "property" ? (
          <meta key={`cm-${i}`} property={tag.key} content={tag.content} />
        ) : tag.attribute === "http-equiv" ? (
          <meta key={`cm-${i}`} httpEquiv={tag.key} content={tag.content} />
        ) : null,
      )}
      {meta.jsonLd.map((block, i) => (
        <script
          key={`ld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJson(block) }}
        />
      ))}
      {scripts.head.map((script) => (
        <ScriptTag key={script.id} script={script} inHead />
      ))}
    </>
  );
}

/** Scripts for the start or end of <body>. */
export function MetaBodyScripts({ scripts }) {
  return (
    <>
      {scripts.map((script) => (
        <ScriptTag key={script.id} script={script} />
      ))}
    </>
  );
}

function ScriptTag({ script, inHead = false }) {
  switch (script.type) {
    case "external":
      return <script src={script.src} async={script.async || undefined} defer={script.defer || undefined} />;
    case "inline":
      return (
        <script dangerouslySetInnerHTML={{ __html: script.content.replace(/<\/script/gi, "<\\/script") }} />
      );
    case "html":
      // <head> can't hold a wrapper element, so head snippets are converted to elements.
      return inHead ? (
        <>{headHtmlToElements(script.content, script.id)}</>
      ) : (
        <div
          style={{ display: "contents" }}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: script.content }}
        />
      );
    default:
      return null;
  }
}
