export function groupBy<T>(list: T[], key: keyof T): Record<string, T> {
  return list.reduce(
    (obj, item) => {
      obj[item[key] as string] = item;
      return obj;
    },
    {} as Record<string, T>
  );
}

export function groupById<T extends { id: string }>(
  list: T[]
): Record<string, T> {
  return groupBy(list, 'id');
}
