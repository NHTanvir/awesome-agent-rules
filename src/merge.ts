export const start = (name: string): string => `<!-- aar:start ${name} -->`;
export const end = (name: string): string => `<!-- aar:end ${name} -->`;

export const eolOf = (text: string): string => (text.includes("\r\n") ? "\r\n" : "\n");
const toEol = (text: string, eol: string): string => text.replace(/\r?\n/g, eol);

function range(text: string, name: string): [number, number] | undefined {
  const from = text.indexOf(start(name));
  if (from === -1) return undefined;
  const to = text.indexOf(end(name), from);
  if (to === -1) return undefined;
  return [from, to + end(name).length];
}

export function upsertBlock(text: string, name: string, content: string): string {
  const eol = text === "" ? "\n" : eolOf(text);
  const block = toEol(`${start(name)}\n${content.trim()}\n${end(name)}`, eol);
  const found = range(text, name);
  if (found) return text.slice(0, found[0]) + block + text.slice(found[1]);
  if (text.trim() === "") return `${block}${eol}`;
  return `${text.replace(/(\r?\n)*$/, "")}${eol}${eol}${block}${eol}`;
}

export function removeBlock(text: string, name: string): string {
  const found = range(text, name);
  if (!found) return text;
  const eol = eolOf(text);
  const before = text.slice(0, found[0]).replace(/(\r?\n){1,2}$/, "");
  const after = text.slice(found[1]).replace(/^(\r?\n)+/, "");
  if (!before && !after) return "";
  if (!before) return after;
  if (!after) return `${before}${eol}`;
  return `${before}${eol}${eol}${after}`;
}

export function hasBlocks(text: string): boolean {
  return /<!-- aar:start [a-z0-9-]+ -->/.test(text);
}

export function ensureLine(text: string, line: string): string {
  if (text.split(/\r?\n/).some((existing) => existing.trim() === line)) return text;
  const eol = text === "" ? "\n" : eolOf(text);
  if (text.trim() === "") return `${line}${eol}`;
  return `${text.replace(/(\r?\n)*$/, "")}${eol}${eol}${line}${eol}`;
}
