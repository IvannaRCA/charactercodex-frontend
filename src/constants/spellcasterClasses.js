export const SPELLCASTER_CLASS_NAMES = ["WIZARD", "CLERIC", "BARD"];

export function isSpellcasterClassName(className) {
  return SPELLCASTER_CLASS_NAMES.includes(className?.toUpperCase());
}