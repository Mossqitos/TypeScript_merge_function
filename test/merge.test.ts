import { merge } from "../src/merge";

describe("merge", () => {
  it("merges three typical collections into ascending order", () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [2, 4, 6];
    const collection_3 = [9, 7, 0]; // descending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 9]);
  });

  it("handles all empty collections", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("handles when only collection_1 has elements", () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
  });

  it("handles when only collection_2 has elements", () => {
    expect(merge([], [4, 5, 6], [])).toEqual([4, 5, 6]);
  });

  it("handles when only collection_3 has elements (descending input)", () => {
    expect(merge([], [], [9, 5, 1])).toEqual([1, 5, 9]);
  });

  it("handles collections of different lengths", () => {
    const collection_1 = [1, 10, 20];
    const collection_2 = [2];
    const collection_3 = [15, 5, 3];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 3, 5, 10, 15, 20]);
  });

  it("handles duplicate values across collections", () => {
    const collection_1 = [1, 2, 2];
    const collection_2 = [2, 3, 3];
    const collection_3 = [5, 3, 2];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 2, 2, 2, 3, 3, 3, 5]);
  });

  it("handles negative numbers", () => {
    const collection_1 = [-10, -3, 0];
    const collection_2 = [-5, 2, 8];
    const collection_3 = [7, -1, -8];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([-10, -8, -5, -3, -1, 0, 2, 7, 8]);
  });

  it('handles a single-element collection_3 (trivially "descending")', () => {
    expect(merge([1, 2], [3, 4], [0])).toEqual([0, 1, 2, 3, 4]);
  });

  it("produces the same length as the sum of all inputs", () => {
    const collection_1 = [1, 4, 8, 12];
    const collection_2 = [2, 3, 9];
    const collection_3 = [20, 15, 5, 1, 0];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result.length).toBe(
      collection_1.length + collection_2.length + collection_3.length,
    );
  });

  it("is actually sorted ascending (no element is greater than the next)", () => {
    const collection_1 = [3, 6, 9, 30];
    const collection_2 = [1, 2, 50];
    const collection_3 = [100, 40, 10, -5];

    const result = merge(collection_1, collection_2, collection_3);

    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i]).toBeLessThanOrEqual(result[i + 1]);
    }
  });
});
