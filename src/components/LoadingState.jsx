import { Box, CircularProgress, Typography } from '@mui/material';

// Индикатор загрузки: крутилка + подпись
function LoadingState({ text }) {
  return (
    <Box
      role="status"
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, py: 6 }}
    >
      <CircularProgress color="primary" />
      <Typography color="text.secondary">{text}</Typography>
    </Box>
  );
}

export default LoadingState;
