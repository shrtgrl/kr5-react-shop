// Цена со скидкой: например, 3000 руб. и скидка 10% → 2700 руб.
export function getFinalPrice(product) {
  const discount = product.discountPercent || 0;
  return Math.round((product.price * (100 - discount)) / 100);
}

export function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')} руб.`;
}
