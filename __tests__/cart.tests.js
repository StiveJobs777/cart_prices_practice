const { createCart, addItem, removeItem, countItems } = require("../src/cart");

describe("createCart", () => {
  test("возвращает пустой массив", () => {
    expect(createCart()).toEqual([]);
  });
});

describe("addItem", () => {
  test(" добавляет новый товар", () => {
    const cart = createCart();
    const item = { id: 1, tittle: "book", price: 100 };
    const result = addItem(cart, item);
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(item);
  });
});

describe("addItem", () => {
  test("увеличивает quantity у существующего товара", () => {
    const item = { id: 1, title: "book", price: 100, quantity: 1 };

    let cart = createCart();
    cart = addItem(cart, item);
    cart = addItem(cart, { ...item, quantity: 2 });

    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(3);
    expect(cart[0]).toEqual({ ...item, quantity: 3 });
  });
});

describe("removeItem", () => {
  test("удаляет товар по id", () => {
    const book = { id: 1, title: "book", price: 100, quantity: 1 };
    const pen = { id: 2, title: "pen", price: 10, quantity: 1 };

    let cart = createCart();
    cart = addItem(cart, book);
    cart = addItem(cart, pen);

    const result = removeItem(cart, 1);

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(pen);
    expect(result.find((i) => i.id === 1)).toBeUndefined();
  });
});

describe("countItems", () => {
  test("считает общее количество единиц", () => {
    const items = [
      { id: 1, title: "book", price: 100, quantity: 1 },
      { id: 2, title: "pen", price: 10, quantity: 3 },
    ];

    expect(countItems(items)).toBe(4);
  });
});
