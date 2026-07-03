function reverse(arr: number[]): number[] {
  const result: number[] = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[arr.length - 1 - i];
  }
  return result;
}

function mergeTwoAscending(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  while (i < a.length) {
    result.push(a[i]);
    i++;
  }

  while (j < b.length) {
    result.push(b[j]);
    j++;
  }

  return result;
}

export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const ascendingCollection3 = reverse(collection_3);

  const merged12 = mergeTwoAscending(collection_1, collection_2);
  const mergedAll = mergeTwoAscending(merged12, ascendingCollection3);

  return mergedAll;
}
