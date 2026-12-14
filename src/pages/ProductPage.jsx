import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Alert, Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import LoadingState from '../components/LoadingState';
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
    return <LoadingState text="Загрузка пластинки..." />;
  }

  if (error) {
    return (
      <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h2">
          Не удалось загрузить пластинку
        </Typography>
        <Alert
          severity="error"
          sx={{ width: '100%' }}
          action={
            <Button color="inherit" size="small" onClick={handleRetry}>
              Попробовать снова
            </Button>
          }
        >
          {error}
        </Alert>
      </Stack>
    );
  }

  if (!product) {
    return (
      <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h2">
          Пластинка не найдена
        </Typography>
        <Alert severity="warning" sx={{ width: '100%' }}>
          Проверьте адрес страницы или вернитесь в каталог.
        </Alert>
        <Button component={Link} to="/catalog" variant="contained">
          Вернуться в каталог
        </Button>
      </Stack>
    );
  }

  const hasDiscount = product.discountPercent > 0;
  const quantity = getQuantity(product.id);

  return (
    <Stack spacing={3}>
      <Button
        component={Link}
        to="/catalog"
        startIcon={<ArrowBackIcon />}
        sx={{ alignSelf: 'flex-start' }}
      >
        Назад в каталог
      </Button>

      <Paper
        component="article"
        sx={{
          p: { xs: 2, md: 4 },
          border: 1,
          borderColor: 'divider',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4,
          alignItems: 'start'
        }}
      >
        <Box
          component="img"
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={`Обложка пластинки ${product.title}`}
          sx={{ width: '100%', height: 'auto', borderRadius: 3, bgcolor: '#ffffff' }}
        />

        <Stack spacing={2}>
          <Typography variant="h4" component="h2">
            {product.title}
          </Typography>

          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Chip label={getCategoryLabel(product.category)} variant="outlined" />
            <Chip label={`${product.year} год`} variant="outlined" />
            <Chip label={`★ ${product.rating}`} variant="outlined" />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
          </Stack>

          <Typography color="text.secondary">{product.description}</Typography>

          <Box>
            <Typography variant="h4" component="p">
              {formatPrice(getFinalPrice(product))}
            </Typography>
            {hasDiscount && (
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 0.5 }}>
                <Typography component="s" color="text.secondary">
                  {formatPrice(product.price)}
                </Typography>
                <Chip label={`−${product.discountPercent}%`} color="secondary" size="small" />
              </Stack>
            )}
          </Box>

          <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              color={quantity > 0 ? 'secondary' : 'primary'}
              disabled={!product.isAvailable}
              onClick={() => onAddToCart(product)}
            >
              {quantity > 0 ? `В корзине (${quantity}) +1` : 'Добавить в корзину'}
            </Button>
            <Button component={Link} to="/order" variant="outlined" size="large">
              Оставить заявку
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Stack>
  );
}

export default ProductPage;
