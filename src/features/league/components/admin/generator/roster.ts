export const capacity = 8;

export function canFit(
  count: number,
  incoming: number,
  flexible: boolean,
): boolean {
  return incoming > 0 && (flexible || count + incoming <= capacity);
}
