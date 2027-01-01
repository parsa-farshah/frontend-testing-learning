import { CheckNumbers } from "./CheckNumbers";

export const PlusNumbers = (num1: number, num2: number) => {
  CheckNumbers(num1);
  CheckNumbers(num2);
  return num1 + num2;
};
