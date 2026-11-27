const { createCart, addItem, removeItem} = require("../src/cart");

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

discribe('removeItem', () => {
    
})