import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/priceUtils';

function CartPage({ cart }) {
  const { cartItems, totalCount, totalPrice, changeQuantity, removeFromCart, clearCart } = cart;

  if (cartItems.length === 0) {
    return (
      <main className="app-main">
        <section className="cart-page">
          <h2>Корзина</h2>
          <p className="status-message">Корзина пока пуста. Загляните в каталог — там 11 пластинок.</p>
          <Link className="button-link" to="/catalog">
            Перейти в каталог
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="app-main">
      <section className="cart-page">
        <h2>Корзина</h2>

        <ul className="cart-list">
          {cartItems.map((item) => (
            <li className="cart-item" key={item.id}>
              <img
                className="cart-item__image"
                src={`${import.meta.env.BASE_URL}${item.image}`}
                alt={`Обложка пластинки ${item.title}`}
                width="96"
                height="96"
              />

              <div className="cart-item__info">
                <Link className="cart-item__title" to={`/catalog/${item.id}`}>
                  {item.title}
                </Link>
                <p className="cart-item__price">{formatPrice(item.price)} за шт.</p>
              </div>

              <div className="cart-item__quantity" aria-label={`Количество: ${item.quantity}`}>
                <button
                  type="button"
                  aria-label="Уменьшить количество"
                  onClick={() => changeQuantity(item.id, -1)}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  aria-label="Увеличить количество"
                  onClick={() => changeQuantity(item.id, 1)}
                >
                  +
                </button>
              </div>

              <p className="cart-item__sum">{formatPrice(item.price * item.quantity)}</p>

              <button
                className="cart-item__remove"
                type="button"
                aria-label={`Удалить ${item.title} из корзины`}
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <div className="cart-summary">
          <p>
            Товаров: <strong>{totalCount}</strong>
          </p>
          <p className="cart-summary__total">
            Итого: <strong>{formatPrice(totalPrice)}</strong>
          </p>
          <div className="cart-summary__actions">
            <button className="button-link button-link--secondary" type="button" onClick={clearCart}>
              Очистить корзину
            </button>
            <Link className="button-link" to="/order">
              Оформить заявку
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CartPage;
