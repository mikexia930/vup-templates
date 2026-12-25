/** 按首次出现的顺序去重，不修改原数组。 */
export function unique<T>(values: readonly T[]): T[] {
  return [...new Set(values)];
}
