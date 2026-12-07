import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import HeroSlider from '../components/HeroSlider';
import ProductList from '../components/ProductList';
import { getRandomProducts } from '../utils/productUtils';

const RANDOM_PRODUCTS_COUNT = 3;

const advantages = [
  {
    title: 'Оригинальные издания',
    text: 'Только лицензионный винил от официальных дистрибьюторов.'
  },
  {
    title: 'Бережная упаковка',
    text: 'Пластинки едут в жёстких коробках с защитой углов.'
  },
  {
    title: 'Подбор под вкус',
    text: 'Оставьте заявку — поможем найти редкий релиз.'
  }
];

function HomePage({ onAddToCart, getQuantity }) {
  const [products, setProducts] = useState([]);
  const [randomProducts, setRandomProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({ signal: controller.signal });

        setProducts(loadedProducts);
        setRandomProducts(getRandomProducts(loadedProducts, RANDOM_PRODUCTS_COUNT));
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить пластинки.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, []);

  // Слайдер показывает пластинки со скидкой, которые есть в наличии
  const saleProducts = products.filter(
    (product) => product.discountPercent > 0 && product.isAvailable
  );

  function handleShuffle() {
    setRandomProducts(getRandomProducts(products, RANDOM_PRODUCTS_COUNT));
  }

  return (
    <main className="app-main">
      <div className="home-page">
        {isLoading && <p className="status-message">Загрузка пластинок...</p>}
        {error && <p className="status-message status-message--error">{error}</p>}

        <HeroSlider slides={saleProducts} />

        <section className="home-section" aria-labelledby="random-title">
          <div className="home-section__header">
            <div>
              <h2 id="random-title">Случайный выбор</h2>
              <p>Три пластинки, которые стоит послушать сегодня.</p>
            </div>
            <button
              className="button-link button-link--secondary"
              type="button"
              onClick={handleShuffle}
              disabled={products.length === 0}
            >
              Перемешать
            </button>
          </div>

          {!isLoading && !error && (
            <ProductList
              products={randomProducts}
              onAddToCart={onAddToCart}
              getQuantity={getQuantity}
            />
          )}
        </section>

        <section className="home-section" aria-labelledby="about-title">
          <h2 id="about-title" className="visually-hidden">
            Почему HeartBeat
          </h2>
          <ul className="advantages">
            {advantages.map((item) => (
              <li className="advantages__item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="home-cta">
          <div>
            <h2>Не нашли нужную пластинку?</h2>
            <p>Оставьте заявку — привезём под заказ.</p>
          </div>
          <Link className="hero-slide__button" to="/order">
            Оставить заявку
          </Link>
        </section>
      </div>
    </main>
  );
}

export default HomePage;
