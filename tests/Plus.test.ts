import { PlusNumbers } from "@/utils/PlusNumbers";

test("plus two positive number", () => {
  expect(PlusNumbers(2, 5)).toBe(7);
});

test("plus two negative number", async () => {
  expect(PlusNumbers(-5, -9)).toBe(-14);
});

test("plus negative number & positive number", () => {
  expect(PlusNumbers(-10, 2)).toBe(-8);
});

test("plus negative number with zero", () => {
  expect(PlusNumbers(-10, 0)).toBe(-10);
});

test("plus positive number with zero", () => {
  expect(PlusNumbers(8, 0)).toBe(8);
});

test("plus two float number", () => {
  expect(PlusNumbers(0.1, 0.2)).toBeCloseTo(0.3);
});
