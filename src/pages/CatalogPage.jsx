import { Alert, Box, Button, Chip, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import LoadingState from '../components/LoadingState';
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
    <Stack component="section" spacing={3}>
      <Box>
        <Typography variant="h4" component="h2" gutterBottom>
          Каталог пластинок
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {!isLoading && !error && (
            <Chip label={`Найдено пластинок: ${visibleProducts.length}`} variant="outlined" />
          )}
          <Chip label={`В корзине: ${cartCount}`} color="secondary" />
        </Stack>
      </Box>

      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />

      {isLoading && <LoadingState text="Загрузка пластинок..." />}

      {error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={handleRetry}>
              Попробовать снова
            </Button>
          }
        >
          Не удалось загрузить каталог. {error}
        </Alert>
      )}

      {!isLoading && !error && (
        <ProductList
          products={visibleProducts}
          onAddToCart={onAddToCart}
          getQuantity={getQuantity}
        />
      )}
    </Stack>
  );
}

export default CatalogPage;
