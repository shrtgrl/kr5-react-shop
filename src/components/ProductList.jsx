import { Alert, Box } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart, getQuantity }) {
  if (products.length === 0) {
    return <Alert severity="info">По выбранным условиям пластинки не найдены.</Alert>;
  }

  return (
    <Box
      component="section"
      aria-label="Список пластинок"
      sx={{
        display: 'grid',
        // 1 колонка на телефоне, 2 на планшете, 3 на компьютере
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
        gap: 3
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          cartQuantity={getQuantity(product.id)}
        />
      ))}
    </Box>
  );
}

export default ProductList;
