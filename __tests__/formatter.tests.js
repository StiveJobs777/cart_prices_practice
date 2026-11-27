const { formatPrice, pluralizeItems } = require("../src/formatter");

describe("formatPrice", () => {
  test(" форматирует число с копейками", () => {
    expect(formatPrice(1234.5)).toBe("1 234,50 ₽");
  });
  test(" бросает ошибку для не-числа", () => {
    expect(() => formatPrice("100")).toThrow();
  });
});

describe("pluralizeItems", () => {
  test("склоняет «товар» правильно", () => {
    const cases = [[1, "1 товар"], [3, "3 товара"], [11, "11 товаров"]];
    for (const [count, expected] of cases) {
      expect(pluralizeItems(count)).toBe(expected);
    }
  });
});


