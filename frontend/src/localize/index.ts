// Translating the panel's own strings.
//
// They live where Home Assistant keeps every integration's translations:
// `custom_components/switch_manager/translations/<language>.json`, under the
// `config_panel` category. Home Assistant serves them already merged with
// English, so a language file only has to carry what it translates — and
// adding a language means adding a JSON file, with no rebuild of this bundle.
//
// English is compiled in as well. It is what the panel shows while the strings
// are still on their way, what it falls back to if they never arrive, and what
// the unit tests read without a running Home Assistant.
//
// The strings are fetched raw, with the websocket command `hass.localize` is
// built on, rather than through `hass.localize` itself: that formats them with
// ICU MessageFormat and can only hand back finished text, while `t.parts`
// needs the template to put a lit template in the middle of a sentence and
// still keep the sentence one entry for the translator.
import enTranslations from "../../../custom_components/switch_manager/translations/en.json";

const DOMAIN = "switch_manager";
const CATEGORY = "config_panel";
// How Home Assistant names the strings of a category once it has flattened them
const PREFIX = `component.${DOMAIN}.${CATEGORY}.`;

/** Every dotted path in the English file, so a key that is not one will not compile */
type Leaves<T> = T extends string
  ? never
  : {
      [K in keyof T & string]: T[K] extends string
        ? K
        : `${K}.${Leaves<T[K]>}`;
    }[keyof T & string];

export type TranslationKey = Leaves<typeof enTranslations.config_panel>;

/** Keys that come as a set of CLDR plural forms, addressed by their stem */
type Stem<K> = K extends `${infer S}_other` ? S : never;
export type PluralKey = Stem<TranslationKey>;

export type Placeholders = Record<string, string | number>;

/** Strings by dotted key, the shape both the file and Home Assistant reduce to */
export type Catalogue = Record<string, string>;

function flatten(node: Record<string, unknown>, prefix = ""): Catalogue {
  const out: Catalogue = {};
  for (const [key, value] of Object.entries(node)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out[path] = value;
    else Object.assign(out, flatten(value as Record<string, unknown>, path));
  }
  return out;
}

const english = flatten(
  enTranslations.config_panel as unknown as Record<string, unknown>
);

/**
 * A blueprint writes its action titles in English prose ("hold (released)"),
 * which is not a translation key, so each is addressed under `action.` by a
 * slug of itself: lower case, every run of anything else an underscore.
 */
export const actionSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

// Prefixes the README's title naming convention allows in front of an action
const PREFIXES = ["both", "either"];

const TOKEN = /\{(\w+)\}/g;

export interface Localize {
  /** The string for `key`, with its `{placeholders}` filled in */
  (key: TranslationKey, placeholders?: Placeholders): string;
  /** The form of `key` that fits `count`, with `{count}` filled in */
  plural(key: PluralKey, count: number, placeholders?: Placeholders): string;
  /**
   * The string for `key` split around its `{placeholders}`, so a value can be a
   * lit template. Lets a sentence with markup in the middle of it stay a single
   * entry for the translator.
   */
  parts(key: TranslationKey, values: Record<string, unknown>): unknown[];
  /**
   * What a blueprint calls a button action ("press 2x", "hold (released)"),
   * for display only. A title no language has a word for is given back
   * unchanged, which is what English always does.
   */
  action(title: string): string;
}

// Home Assistant hands us whatever language the user picked, so a tag the
// runtime does not know must not throw
function pluralRulesFor(language?: string): Intl.PluralRules {
  try {
    return new Intl.PluralRules(language || "en");
  } catch {
    return new Intl.PluralRules("en");
  }
}

/** A translator over `translated`, falling back to the compiled-in English */
export function localize(
  language?: string,
  translated: Catalogue = {}
): Localize {
  const plurals = pluralRulesFor(language);
  const lookup = (key: string): string | undefined =>
    translated[key] || english[key];
  // A key no language has shows up as itself rather than as nothing at all
  const text = (key: string) => lookup(key) ?? key;

  // The naming convention is a closed vocabulary apart from the repeat count,
  // so the catalogue carries the words and these two rules the shapes built
  // from them. Nothing they cannot resolve is touched.
  function translateTitle(title: string): string | undefined {
    const direct = lookup(`action.${actionSlug(title)}`);
    if (direct) return direct;
    for (const prefix of PREFIXES) {
      const word = lookup(`action.${prefix}`);
      if (word && title.startsWith(`${prefix} `)) {
        const rest = translateTitle(title.slice(prefix.length + 1));
        if (rest) return `${rest} (${word})`;
      }
    }
    const counted = /^(.+?) (>?\d+x)$/.exec(title);
    if (counted) {
      const base = translateTitle(counted[1]);
      if (base) return `${base} ${counted[2]}`;
    }
    return undefined;
  }

  const translate = ((key: TranslationKey, placeholders?: Placeholders) =>
    placeholders
      ? text(key).replace(TOKEN, (token, name) =>
          name in placeholders ? String(placeholders[name]) : token
        )
      : text(key)) as Localize;

  translate.plural = (key, count, placeholders) => {
    // The CLDR category, the one ICU MessageFormat would pick too, so a
    // language with more than the two English forms (Polish, Russian, Arabic)
    // needs its extra keys and nothing else. A category no key was written for
    // falls back to "other".
    const exact = `${key}_${plurals.select(count)}`;
    const chosen = lookup(exact) ? exact : `${key}_other`;
    return translate(chosen as TranslationKey, { count, ...placeholders });
  };

  translate.parts = (key, values) => {
    const template = text(key);
    const out: unknown[] = [];
    let from = 0;
    for (const match of template.matchAll(TOKEN)) {
      out.push(template.slice(from, match.index));
      out.push(match[1] in values ? values[match[1]] : match[0]);
      from = match.index + match[0].length;
    }
    out.push(template.slice(from));
    return out;
  };

  translate.action = (title) => {
    const raw = title?.trim();
    if (!raw) return title;
    return translateTitle(raw) ?? title;
  };

  return translate;
}

let active = localize();
// A language the user switched away from must not land after the one they are
// waiting for, so only the newest load may install its strings.
let generation = 0;

/** What `loadTranslations` needs of the `hass` object */
export interface TranslationHost {
  language?: string;
  // `hass.callWS` is generic over what it answers; the one answer we read is
  // given its type where it is read.
  callWS?(message: Record<string, unknown>): Promise<any>;
}

/**
 * Loads the panel's strings in the language Home Assistant is showing.
 * Anything that goes wrong leaves the panel in English.
 */
export async function loadTranslations(hass?: TranslationHost): Promise<void> {
  const language = hass?.language;
  const mine = ++generation;
  if (!hass?.callWS) {
    active = localize(language);
    return;
  }
  try {
    const answer: { resources?: Record<string, unknown> } = await hass.callWS({
      type: "frontend/get_translations",
      language,
      category: CATEGORY,
      integration: DOMAIN,
    });
    const translated: Catalogue = {};
    for (const [key, value] of Object.entries(answer?.resources ?? {})) {
      if (typeof value === "string" && key.startsWith(PREFIX)) {
        translated[key.slice(PREFIX.length)] = value;
      }
    }
    if (mine !== generation) return;
    active = localize(language, translated);
  } catch (err) {
    if (mine !== generation) return;
    console.warn(
      `${DOMAIN}: could not load its translations, staying in English`,
      err
    );
    active = localize(language);
  }
}

export const t: Localize = Object.assign(
  (key: TranslationKey, placeholders?: Placeholders) =>
    active(key, placeholders),
  {
    plural: (key: PluralKey, count: number, placeholders?: Placeholders) =>
      active.plural(key, count, placeholders),
    parts: (key: TranslationKey, values: Record<string, unknown>) =>
      active.parts(key, values),
    action: (title: string) => active.action(title),
  }
);
