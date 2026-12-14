import { Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start', py: 4 }}>
      <Typography variant="h2" component="p" color="secondary" sx={{ fontWeight: 800 }}>
        404
      </Typography>
      <Typography variant="h4" component="h2">
        Страница не найдена
      </Typography>
      <Typography color="text.secondary">
        Возможно, адрес был введён неправильно или такой страницы больше не существует.
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Вернуться на главную
      </Button>
    </Stack>
  );
}

export default NotFoundPage;
