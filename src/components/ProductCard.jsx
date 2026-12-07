import { Link } from 'react-router-dom';
import { formatPrice, getFinalPrice } from '../utils/priceUtils';

function ProductCard({ product, onAddToCart, cartQuantity = 0 }) {
  const finalPrice = getFinalPrice(product);
  const hasDiscount = product.discountPercent > 0;

  let buttonText = 'В корзину';
  if (!product.isAvailable) {
    buttonText = 'Нет в наличии';
  } else if (cartQuantity > 0) {
    buttonText = `В корзине (${cartQuantity}) +1`;
  }

  return (
    <article className="product-card">
      {hasDiscount && <span className="product-card__badge">−{product.discountPercent}%</span>}
      {product.image && (
        <img
          className="product-card__image"
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={`Обложка пластинки ${product.title}`}
          width="800"
          height="800"
          loading="lazy"
        />
      )}

      <div className="product-card__body">
        <h3 className="product-card__title">
          <Link to={`/catalog/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="product-card__description">
          {product.year} · {product.description}
        </p>
        <p className="product-card__price">
          {formatPrice(finalPrice)}
          {hasDiscount && <s className="product-card__old-price">{formatPrice(product.price)}</s>}
        </p>
        <p className="product-card__rating">Рейтинг: {product.rating}</p>
        <p className="product-card__status">
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>

        <div className="product-card__actions">
          <Link className="product-card__link" to={`/catalog/${product.id}`}>
            Подробнее
          </Link>
          <button
            className={
              cartQuantity > 0 ? 'product-card__button product-card__button--added' : 'product-card__button'
            }
            type="button"
            disabled={!product.isAvailable}
            onClick={() => onAddToCart(product)}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
