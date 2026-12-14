import { Box, Container, Divider, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

// Год считаем один раз при загрузке модуля, а не при каждом рендере
const currentYear = new Date().getFullYear();

const footerLinkSx = {
  color: '#f3e3d1',
  textDecoration: 'none',
  width: 'fit-content',
  '&:hover': { color: 'secondary.main', textDecoration: 'underline' }
};

const titleSx = {
  color: 'secondary.main',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase'
};

function Footer() {
  return (
    <Box component="footer" sx={{ mt: 6, pt: 4, pb: 2, bgcolor: 'primary.main', color: '#f3e3d1' }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 3
          }}
        >
          <Stack spacing={1}>
            <Typography
              component={Link}
              to="/"
              variant="h6"
              sx={{ ...titleSx, fontSize: 22, letterSpacing: '0.04em', textDecoration: 'none' }}
            >
              HeartBeat
            </Typography>
            <Typography variant="body2">Виниловые пластинки: хип-хоп, R&amp;B, рок и поп.</Typography>
          </Stack>

          <Stack component="nav" aria-label="Навигация в подвале" spacing={1}>
            <Typography variant="overline" component="h2" sx={titleSx}>
              Разделы
            </Typography>
            <MuiLink component={Link} to="/catalog" sx={footerLinkSx}>Каталог</MuiLink>
            <MuiLink component={Link} to="/order" sx={footerLinkSx}>Заявка</MuiLink>
            <MuiLink component={Link} to="/cart" sx={footerLinkSx}>Корзина</MuiLink>
          </Stack>

          <Stack spacing={1}>
            <Typography variant="overline" component="h2" sx={titleSx}>
              Контакты
            </Typography>
            <MuiLink href="mailto:hello@heartbeat.shop" sx={footerLinkSx}>hello@heartbeat.shop</MuiLink>
            <MuiLink href="tel:+70000000000" sx={footerLinkSx}>+7 (000) 000-00-00</MuiLink>
            <Typography variant="body2">Москва, учебный проект</Typography>
          </Stack>
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(255, 166, 73, 0.3)' }} />

        <Typography variant="body2">© {currentYear} HeartBeat · Тарланов Аслан, ЭФБО-03-25</Typography>
      </Container>
    </Box>
  );
}

export default Footer;
