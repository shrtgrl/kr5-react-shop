import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { formatPrice, getFinalPrice } from '../utils/priceUtils';

function getCategoryLabel(value) {
  const category = categories.find((item) => item.value === value);
  return category ? category.label : value;
}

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
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {hasDiscount && (
        <Chip
          label={`−${product.discountPercent}%`}
          color="secondary"
          size="small"
          sx={{ position: 'absolute', top: 12, left: 12, fontWeight: 700, zIndex: 1 }}
        />
      )}

      {product.image && (
        <CardMedia
          component="img"
          image={`${import.meta.env.BASE_URL}${product.image}`}
          alt={`Обложка пластинки ${product.title}`}
          loading="lazy"
          sx={{ aspectRatio: '1 / 1', objectFit: 'cover', bgcolor: '#ffffff' }}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          component="h3"
          gutterBottom
          sx={{ fontSize: 18, lineHeight: 1.3 }}
        >
          <Box
            component={Link}
            to={`/catalog/${product.id}`}
            sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            {product.title}
          </Box>
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.year} · {product.description}
        </Typography>

        <Typography variant="h6" component="p" sx={{ mb: 1.5 }}>
          {formatPrice(finalPrice)}
          {hasDiscount && (
            <Typography
              component="s"
              variant="body2"
              color="text.secondary"
              sx={{ ml: 1 }}
            >
              {formatPrice(product.price)}
            </Typography>
          )}
        </Typography>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip label={getCategoryLabel(product.category)} size="small" variant="outlined" />
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />
          <Chip label={`★ ${product.rating}`} size="small" variant="outlined" />
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, gap: 1, flexWrap: 'wrap' }}>
        <Button component={Link} to={`/catalog/${product.id}`} variant="outlined">
          Подробнее
        </Button>
        <Button
          variant="contained"
          color={cartQuantity > 0 ? 'secondary' : 'primary'}
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
          sx={{ ml: '0 !important' }}
        >
          {buttonText}
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
