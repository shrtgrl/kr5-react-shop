import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getPreparedProducts } from '../utils/productUtils';

function CatalogPage({ onAddToCart, getQuantity, cartCount }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');

  // Загрузка товаров через API-слой
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({
          signal: controller.signal
        });

        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        // Отменённый запрос не должен снимать загрузку у нового запроса
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  return (
    <main className="app-main">
      <section className="catalog-page">
        <div className="catalog-page__header">
          <h2>Каталог пластинок</h2>
          {!isLoading && !error && (
            <p>
              Найдено пластинок: <strong>{visibleProducts.length}</strong>
            </p>
          )}
          <p>
            В корзине: <strong>{cartCount}</strong>
          </p>
        </div>

        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />

        {isLoading && <p className="status-message">Загрузка пластинок...</p>}

        {error && (
          <div className="status-block">
            <p className="status-message status-message--error">
              Не удалось загрузить каталог. {error}
            </p>
            <button className="button-link" type="button" onClick={handleRetry}>
              Попробовать снова
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <ProductList
            products={visibleProducts}
            onAddToCart={onAddToCart}
            getQuantity={getQuantity}
          />
        )}
      </section>
    </main>
  );
}

export default CatalogPage;
