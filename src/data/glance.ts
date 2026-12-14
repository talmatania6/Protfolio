// Helpers for the "At a Glance" cards on case pages.

/** Split a Tools body ("A, B (x, y), C.") into chip labels, keeping commas inside brackets. */
export function toolChips(body: string): string[] {
  const text = body.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim().replace(/\.$/, '');
  const chips: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of text) {
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (ch === ',' && depth === 0) {
      if (current.trim()) chips.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) chips.push(current.trim());
  return chips;
}

/** A stable key per card ("role", "tools", "solution") used for styling. */
export const glanceKind = (title: string) => title.trim().toLowerCase().replace(/[^a-z]+/g, '-');
