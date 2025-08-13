import { it, expect } from "vitest";
import { add } from "./math";

it("should return the correct sum if an array of numbers is provided", () => {
  // Arrange
  const numbers = [1, 2, 3];
  const expectedResult = numbers.reduce((acc, cur) => acc + cur, 0);

  // Action
  const result = add(numbers);

  // Assertion
  expect(result).toBe(expectedResult);
});

it("should return NaN if at least one invalid number is provided", () => {
  // Arrange
  const numbers = [1, "Invalid", 3];

  // Action
  const result = add(numbers);

  // Assertion
  expect(result).toBeNaN();
});

it("should return correct sum if an array of numeric string is provided", () => {
  // Arrange
  const numbers = ["1", "2", "3"];
  const expectedResult = numbers.reduce((acc, cur) => +acc + +cur, 0);

  // Action
  const result = add(numbers);

  // Assertion
  expect(result).toBe(expectedResult);
});

it("should should throw an error if no argument is passed", () => {
  const resultFn = () => {
    add();
  };

  expect(resultFn).toThrow();

  // try {
  //   const result = add();
  // } catch (error) {
  //   expect(error).toBeDefined();
  // }
});

it("should should throw an error if multiple arguments are passed", () => {
  const resultFn = () => {
    add(1, 2, 3);
  };

  expect(resultFn).toThrow(/is not iterable/i);
});
