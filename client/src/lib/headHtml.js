import { createElement } from "react";

// Minimal converter for HTML snippets placed in <head> (from the Meta Admin panel).
// <head> can't hold a wrapper element with raw HTML, so snippets are turned into React
// elements. Handles the elements valid there (meta, link, base, script, style, noscript);
// anything else is skipped with a warning.

const HEAD_TAG =
  /<!--[\s\S]*?-->|<(meta|link|base|script|style|noscript)\b((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*\/?>/gi;
const ATTRIBUTE = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
const RAW_TEXT = new Set(["script", "style", "noscript"]);
const BOOLEAN_ATTRS = new Set(["async", "defer", "nomodule", "disabled"]);
const REACT_ATTR_NAMES = {
  "http-equiv": "httpEquiv",
  charset: "charSet",
  class: "className",
  crossorigin: "crossOrigin",
  hreflang: "hrefLang",
  itemprop: "itemProp",
  nomodule: "noModule",
  referrerpolicy: "referrerPolicy",
};
const NAMED_ENTITIES = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" };

const decodeEntities = (value) =>
  value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|#39);/gi, (entity, code) => {
    const c = code.toLowerCase();
    if (c.startsWith("#x")) return String.fromCodePoint(parseInt(c.slice(2), 16));
    if (c.startsWith("#")) return String.fromCodePoint(parseInt(c.slice(1), 10));
    return NAMED_ENTITIES[c] ?? entity;
  });

function parseAttributes(source) {
  const props = {};
  const attribute = new RegExp(ATTRIBUTE.source, "g");
  let m;
  while ((m = attribute.exec(source)) !== null) {
    const name = m[1].toLowerCase();
    const value = m[2] ?? m[3] ?? m[4];
    const prop = REACT_ATTR_NAMES[name] ?? name;
    props[prop] = BOOLEAN_ATTRS.has(name) ? true : decodeEntities(value ?? "");
  }
  return props;
}

/** Converts an HTML snippet into React elements that may be rendered inside <head>. */
export function headHtmlToElements(html, keyPrefix) {
  const nodes = [];
  const headTag = new RegExp(HEAD_TAG.source, "gi");
  let pos = 0;
  while (pos < html.length) {
    headTag.lastIndex = pos;
    const match = headTag.exec(html);
    // Anything other than whitespace before the next supported tag can't go in <head>.
    const skipped = html.slice(pos, match ? match.index : html.length);
    if (skipped.trim()) {
      console.warn(`[meta] Skipped unsupported <head> HTML in snippet ${keyPrefix}: ${skipped.trim().slice(0, 80)}`);
    }
    if (!match) break;
    pos = headTag.lastIndex;
    const tag = match[1]?.toLowerCase();
    if (!tag) continue; // comment

    const props = { ...parseAttributes(match[2] ?? ""), key: `${keyPrefix}-${nodes.length}` };
    if (RAW_TEXT.has(tag)) {
      const close = html.toLowerCase().indexOf(`</${tag}`, pos);
      const end = close === -1 ? html.length : close;
      const content = html.slice(pos, end);
      pos = close === -1 ? html.length : html.indexOf(">", close) + 1 || html.length;
      if (content.trim()) props.dangerouslySetInnerHTML = { __html: content };
    }
    nodes.push(createElement(tag, props));
  }
  return nodes;
}
