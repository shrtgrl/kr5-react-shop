import { Link, useParams } from 'react-router-dom';
import { categories, products } from '../data/products';

function getCategoryLabel(value) {
  const category = categories.find((item) => item.value === value);
  return category ? category.label : value;
}

function ProductPage() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === Number(productId));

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
              <strong>Цена:</strong> {product.price.toLocaleString('ru-RU')} руб.
            </p>
            <p>
              <strong>Рейтинг:</strong> {product.rating}
            </p>
            <p>
              <strong>Статус:</strong> {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </p>
            <Link className="button-link" to="/order">
              Оставить заявку
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}

export default ProductPage;
