export function getModifier(score) {
  return Math.floor((Number(score) - 10) / 2);
}

export function formatModifier(modifier) {
  return modifier >= 0 ? `+${modifier}` : `${modifier}`;
}