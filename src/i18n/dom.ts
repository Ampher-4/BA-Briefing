import { getLocale, isMessage, localeStorageKey, onLocaleChange, resolveLocale, setLocale, t, type Locale } from "./index";

const texts = new WeakMap<Text, () => void>();

/** Keep the text node as the binding owner. Replacing the text naturally removes its binding. */
export function bindText(element: Element, render: () => string) {
  const node = document.createTextNode(render());
  element.replaceChildren(node);
  texts.set(node, () => { node.data = render(); });
}

const attributes = new WeakMap<Element, Map<string, () => string>>();

export function bindAttribute(element: Element, name: string, render: () => string) {
  let fields = attributes.get(element);
  if (!fields) {
    fields = new Map();
    attributes.set(element, fields);
  }
  fields.set(name, render);
  element.setAttribute(name, render());
}

function walk(root: Node, visit: (node: Node) => void) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  visit(root);
  while (walker.nextNode()) visit(walker.currentNode);
}

/** Bind authored markup before inserting any replay, file or player data. */
export function localizeTemplate(root: Node) {
  walk(root, node => {
    if (node instanceof Text) {
      const original = node.data;
      const source = original.trim();
      if (!isMessage(source)) return;
      const refresh = () => { node.data = original.replace(source, () => t(source)); };
      texts.set(node, refresh);
      refresh();
    } else if (node instanceof Element) {
      for (const name of ["aria-label", "title", "alt", "content"]) {
        const value = node.getAttribute(name);
        if (value && isMessage(value)) bindAttribute(node, name, () => t(value));
      }
    }
  });
}

export function initLanguage(select: HTMLSelectElement) {
  const url = new URL(location.href);
  let saved = null;
  try { saved = localStorage.getItem(localeStorageKey); } catch { /* Storage is optional. */ }
  setLocale(resolveLocale(url.searchParams.get("lang"), saved, navigator.languages));
  const reflectLocale = () => { document.documentElement.lang = select.value = getLocale(); };
  reflectLocale();
  localizeTemplate(document.documentElement);
  onLocaleChange(() => {
    reflectLocale();
    walk(document, node => {
      if (node instanceof Text) texts.get(node)?.();
      else if (node instanceof Element) {
        attributes.get(node)?.forEach((render, name) => node.setAttribute(name, render()));
      }
    });
  });
  window.addEventListener("storage", event => {
    if (event.storageArea !== localStorage || (event.key !== null && event.key !== localeStorageKey)) return;
    const linked = new URL(location.href).searchParams.get("lang");
    setLocale(resolveLocale(linked, event.newValue, navigator.languages));
  });
  select.onchange = () => {
    const locale = select.value as Locale;
    try { localStorage.setItem(localeStorageKey, locale); } catch { /* Keep the in-memory preference. */ }
    const next = new URL(location.href);
    if (next.searchParams.has("lang")) {
      next.searchParams.set("lang", locale);
      history.replaceState(history.state, "", next);
    }
    setLocale(locale);
  };
}
