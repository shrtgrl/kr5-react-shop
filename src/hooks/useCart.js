import { useEffect, useState } from 'react';
import { getFinalPrice } from '../utils/priceUtils';

const CART_STORAGE_KEY = 'kr5-react-shop-cart';

// Читаем корзину из localStorage один раз при запуске приложения
function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];
    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch {
    return [];
  }
}

// Собственный хук: вся логика корзины в одном месте.
// Элемент корзины: { id, title, image, price, quantity }
export function useCart() {
  const [cartItems, setCartItems] = useState(loadCart);

  // Любое изменение корзины сразу сохраняем
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      // Пластинка уже в корзине → увеличиваем количество
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      // Новой пластинки ещё нет → добавляем в конец массива
      return [
        ...prevItems,
        {
          id: product.id,
          title: product.title,
          image: product.image,
          price: getFinalPrice(product),
          quantity: 1
        }
      ];
    });
  }

  function changeQuantity(productId, delta) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        // если количество стало 0 — товар убирается из корзины
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCartItems([]);
  }

  function getQuantity(productId) {
    const item = cartItems.find((cartItem) => cartItem.id === productId);
    return item ? item.quantity : 0;
  }

  // Производные значения считаем из состояния, отдельно не храним
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return {
    cartItems,
    totalCount,
    totalPrice,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    getQuantity
  };
}
