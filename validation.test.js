import { it, expect, describe } from "vitest";
import { validateArrayNotEmpty, validateEmail } from "./validation";

describe("validateEmail()", () => {
  it("should validate a correct email", () => {
    const email = "example@gmail.com";

    const resultFn = () => validateEmail(email);

    expect(resultFn).not.toThrow();
  });

  it("should throw an error if invalid email is provided", () => {
    const email = "example@gmail";

    const resultFn = () => validateEmail(email);

    expect(resultFn).toThrow();
  });

  it("should throw an error if an empty string is passed", () => {
    const email = "";

    const resultFn = () => validateEmail(email);

    expect(resultFn).toThrow();
  });

  it("throw an error for a null email", () => {
    expect(() => validateEmail(null)).toThrow("Invalid email address");
  });

  it("throw an error for an undefined email", () => {
    expect(() => validateEmail(undefined)).toThrow("Invalid email address");
  });
});

describe("validateArrayNotEmpty()", () => {
  it("should validate non-empty array", () => {
    const array = [2, 5];

    const resultFn = () => validateArrayNotEmpty(array);

    expect(resultFn).not.toThrow();
  });

  it("throws an error for an empty array", () => {
    expect(() => validateArrayNotEmpty([])).toThrow("Array can not be empty");
  });

  it("throws an error for a non-array input", () => {
    expect(() => validateArrayNotEmpty("not an array")).toThrow(
      "Array can not be empty"
    );
  });

  it("throws an error for a null input", () => {
    expect(() => validateArrayNotEmpty(null)).toThrow("Array can not be empty");
  });

  it("throws an error for an undefined input", () => {
    expect(() => validateArrayNotEmpty(undefined)).toThrow(
      "Array can not be empty"
    );
  });
});
