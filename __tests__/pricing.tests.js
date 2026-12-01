const { getCategoryDiscount, getTotal } = require("../src/pricing");
gity
const items = [
  { id: 1, item: "marker", price: 50, quantity: 3 },
  { id: 2, item: "book", price: 100, quantity: 1 },
  { id: 3, item: "chees", price: 25, quantity: 5 },
  { id: 4, item: "notpad", price: 80, quantity: 10 },
];

describe("getQuantityDiscount", () => {
  test("возвращает скидку в зависимости от количества товаров", () => {
    const expected = [7.5, 0, 12.5, 120];

    items.forEach((item, i) => {
      expect(getQuantityDiscount(item)).toBeCloseTo(expected[i]);
    });
  });
});

const cart = [
  { id: 1, title: "book", category: "books", price: 500, quantity: 10 }, // 5000
  { id: 2, title: "phone", category: "electronics", price: 6000, quantity: 1 }, // 6000
  { id: 3, title: "pen", category: "stationery", price: 100, quantity: 5 }, // 500
];

describe("getCategoryDiscount", () => {
  test("5% на книги и 7% на электронику при subtotal >= 10000", () => {
    expect(getCategoryDiscount(cart)).toBeCloseTo(670);
  });

  test("электроника: порог по subtotal ровно 10000", () => {
    const at = [{ id: 1, category: "electronics", price: 10000, quantity: 1 }];
    const below = [
      { id: 1, category: "electronics", price: 9999, quantity: 1 },
    ];

    expect(getCategoryDiscount(at)).toBeCloseTo(700); // 10000 * 0.07
    expect(getCategoryDiscount(below)).toBe(0);
  });

  test("скидка на книги не зависит от subtotal", () => {
    const books = [{ id: 1, category: "books", price: 100, quantity: 1 }];

    expect(getCategoryDiscount(books)).toBeCloseTo(5);
  });
});

describe("getTotal", () => {
  test("обычная корзина: итог = subtotal − сумма скидок", () => {
    expect(getTotal(cart)).toBeCloseTo(9685);
  });

  test("пустая корзина даёт 0", () => {
    expect(getTotal([])).toBe(0);
  });

  test("итог не уходит в минус (защита на некорректных данных)", () => {
    const broken = [{ id: 1, category: "books", price: -100, quantity: 1 }];

    expect(getTotal(broken)).toBe(0);
  });
});
