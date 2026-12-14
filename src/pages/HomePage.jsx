import ShuffleIcon from '@mui/icons-material/Shuffle';
import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import HeroSlider from '../components/HeroSlider';
import LoadingState from '../components/LoadingState';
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
    <Stack spacing={6}>
      {isLoading && <LoadingState text="Загрузка пластинок..." />}
      {error && <Alert severity="error">{error}</Alert>}

      <HeroSlider slides={saleProducts} />

      <Stack component="section" spacing={2.5} aria-labelledby="random-title">
        <Stack
          direction="row"
          useFlexGap
          sx={{ flexWrap: 'wrap', gap: 1.5, justifyContent: 'space-between', alignItems: 'flex-end' }}
        >
          <Box>
            <Typography id="random-title" variant="h5" component="h2">
              Случайный выбор
            </Typography>
            <Typography color="text.secondary">
              Три пластинки, которые стоит послушать сегодня.
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<ShuffleIcon />}
            onClick={handleShuffle}
            disabled={products.length === 0}
          >
            Перемешать
          </Button>
        </Stack>

        {!isLoading && !error && (
          <ProductList
            products={randomProducts}
            onAddToCart={onAddToCart}
            getQuantity={getQuantity}
          />
        )}
      </Stack>

      <Box
        component="section"
        aria-label="Почему HeartBeat"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 2
        }}
      >
        {advantages.map((item) => (
          <Paper key={item.title} sx={{ p: 3, border: 1, borderColor: 'divider' }}>
            <Typography variant="h6" component="h3" gutterBottom>
              {item.title}
            </Typography>
            <Typography color="text.secondary">{item.text}</Typography>
          </Paper>
        ))}
      </Box>

      <Paper
        component="section"
        sx={{
          p: { xs: 3, md: 4 },
          bgcolor: '#ffe9d1',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <Box>
          <Typography variant="h5" component="h2">
            Не нашли нужную пластинку?
          </Typography>
          <Typography color="text.secondary">Оставьте заявку — привезём под заказ.</Typography>
        </Box>
        <Button component={Link} to="/order" variant="contained" size="large">
          Оставить заявку
        </Button>
      </Paper>
    </Stack>
  );
}

export default HomePage;
