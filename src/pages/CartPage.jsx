import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
import { Alert, Box, Button, IconButton, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/priceUtils';

function CartPage({ cart }) {
  const { cartItems, totalCount, totalPrice, changeQuantity, removeFromCart, clearCart } = cart;

  if (cartItems.length === 0) {
    return (
      <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h2">
          Корзина
        </Typography>
        <Alert severity="info" sx={{ width: '100%' }}>
          Корзина пока пуста. Загляните в каталог — там 11 пластинок.
        </Alert>
        <Button component={Link} to="/catalog" variant="contained">
          Перейти в каталог
        </Button>
      </Stack>
    );
  }

  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2">
        Корзина
      </Typography>

      <Stack component="ul" spacing={1.5} sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {cartItems.map((item) => (
          <Paper
            component="li"
            key={item.id}
            sx={{
              p: 1.5,
              border: 1,
              borderColor: 'divider',
              display: 'grid',
              alignItems: 'center',
              gap: { xs: 1, sm: 2 },
              gridTemplateColumns: { xs: '72px 1fr auto', sm: '96px 1fr auto auto auto' },
              gridTemplateAreas: {
                xs: '"image info remove" "image quantity sum"',
                sm: '"image info quantity sum remove"'
              }
            }}
          >
            <Box
              component="img"
              src={`${import.meta.env.BASE_URL}${item.image}`}
              alt={`Обложка пластинки ${item.title}`}
              sx={{
                gridArea: 'image',
                width: { xs: 72, sm: 96 },
                height: { xs: 72, sm: 96 },
                objectFit: 'cover',
                borderRadius: 2,
                bgcolor: '#ffffff'
              }}
            />

            <Box sx={{ gridArea: 'info' }}>
              <Typography
                component={Link}
                to={`/catalog/${item.id}`}
                sx={{
                  fontWeight: 700,
                  color: 'text.primary',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formatPrice(item.price)} за шт.
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={1}
              aria-label={`Количество: ${item.quantity}`}
              sx={{ gridArea: 'quantity', alignItems: 'center' }}
            >
              <IconButton
                size="small"
                aria-label="Уменьшить количество"
                onClick={() => changeQuantity(item.id, -1)}
                sx={{ border: 1, borderColor: 'divider' }}
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography sx={{ minWidth: 24, textAlign: 'center', fontWeight: 700 }}>
                {item.quantity}
              </Typography>
              <IconButton
                size="small"
                aria-label="Увеличить количество"
                onClick={() => changeQuantity(item.id, 1)}
                sx={{ border: 1, borderColor: 'divider' }}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Typography
              sx={{ gridArea: 'sum', fontWeight: 700, textAlign: 'right', minWidth: { sm: 110 } }}
            >
              {formatPrice(item.price * item.quantity)}
            </Typography>

            <IconButton
              aria-label={`Удалить ${item.title} из корзины`}
              onClick={() => removeFromCart(item.id)}
              sx={{ gridArea: 'remove', justifySelf: 'end' }}
            >
              <DeleteOutlineIcon />
            </IconButton>
          </Paper>
        ))}
      </Stack>

      <Paper
        sx={{
          p: 3,
          bgcolor: '#ffe9d1',
          display: 'flex',
          flexDirection: 'column',
          alignItems: { xs: 'stretch', sm: 'flex-end' },
          gap: 1
        }}
      >
        <Typography>
          Товаров: <strong>{totalCount}</strong>
        </Typography>
        <Typography variant="h5" component="p">
          Итого: <strong>{formatPrice(totalPrice)}</strong>
        </Typography>
        <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap', mt: 1 }}>
          <Button variant="outlined" onClick={clearCart}>
            Очистить корзину
          </Button>
          <Button component={Link} to="/order" variant="contained">
            Оформить заявку
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}

export default CartPage;
