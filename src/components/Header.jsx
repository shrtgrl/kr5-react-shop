import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' }
];

// NavLink сам добавляет класс .active текущей ссылке — подсвечиваем её через sx
const navButtonSx = {
  color: '#fff6ec',
  px: 1.5,
  '&:hover': { backgroundColor: 'rgba(255, 166, 73, 0.15)' },
  '&.active': {
    color: 'primary.main',
    backgroundColor: 'secondary.main'
  }
};

function Header({ cartCount }) {
  return (
    <AppBar position="static" color="primary">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ py: 1.5, gap: 2, flexWrap: 'wrap' }}>
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              component={Link}
              to="/"
              variant="h5"
              sx={{
                color: 'secondary.main',
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textDecoration: 'none'
              }}
            >
              HeartBeat
            </Typography>
            <Typography variant="body2" sx={{ color: '#f3e3d1' }}>
              Магазин виниловых пластинок на React
            </Typography>
          </Box>

          <Box component="nav" aria-label="Основная навигация" sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
            {navItems.map((item) => (
              <Button key={item.to} component={NavLink} to={item.to} end={item.end} sx={navButtonSx}>
                {item.label}
              </Button>
            ))}

            <Button
              component={NavLink}
              to="/cart"
              sx={navButtonSx}
              startIcon={
                <Badge
                  badgeContent={cartCount}
                  max={99}
                  sx={{
                    '& .MuiBadge-badge': { bgcolor: '#fff6ec', color: 'primary.main', fontWeight: 700 }
                  }}
                >
                  <ShoppingCartIcon />
                </Badge>
              }
            >
              Корзина
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
