import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { categories } from '../data/categories';
import { formatPrice, getFinalPrice } from '../utils/priceUtils';

function getCategoryLabel(value) {
  const category = categories.find((item) => item.value === value);
  return category ? category.label : value;
}

function ProductPage({ onAddToCart, getQuantity }) {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });

        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить пластинку.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <section className="product-page">
          <p className="status-message">Загрузка пластинки...</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <section className="product-page">
          <h2>Не удалось загрузить пластинку</h2>
          <p className="status-message status-message--error">{error}</p>
          <button className="button-link" type="button" onClick={handleRetry}>
            Попробовать снова
          </button>
        </section>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="app-main">
        <section className="product-page">
          <h2>Пластинка не найдена</h2>
          <p>Проверьте адрес страницы или вернитесь в каталог.</p>
          <Link className="button-link" to="/catalog">
            Вернуться в каталог
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="app-main">
      <section className="product-page">
        <Link className="back-link" to="/catalog">
          ← Назад в каталог
        </Link>

        <article className="product-details">
          {product.image && (
            <img
              className="product-details__image"
              src={`${import.meta.env.BASE_URL}${product.image}`}
              alt={`Обложка пластинки ${product.title}`}
              width="800"
              height="800"
            />
          )}

          <div className="product-details__content">
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p>
              <strong>Жанр:</strong> {getCategoryLabel(product.category)}
            </p>
            <p>
              <strong>Год:</strong> {product.year}
            </p>
            <p>
              <strong>Цена:</strong> {formatPrice(getFinalPrice(product))}
              {product.discountPercent > 0 && (
                <>
                  {' '}
                  <s className="product-card__old-price">{formatPrice(product.price)}</s>{' '}
                  <span className="discount-label">−{product.discountPercent}%</span>
                </>
              )}
            </p>
            <p>
              <strong>Рейтинг:</strong> {product.rating}
            </p>
            <p>
              <strong>Статус:</strong> {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </p>
            <div className="product-details__actions">
              <button
                className="button-link"
                type="button"
                disabled={!product.isAvailable}
                onClick={() => onAddToCart(product)}
              >
                {getQuantity(product.id) > 0
                  ? `В корзине (${getQuantity(product.id)}) +1`
                  : 'Добавить в корзину'}
              </button>
              <Link className="button-link button-link--secondary" to="/order">
                Оставить заявку
              </Link>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

export default ProductPage;
