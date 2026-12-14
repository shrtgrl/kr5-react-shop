import { TextField } from '@mui/material';

// Поле формы на основе TextField: подпись, ошибка (error + helperText)
// и связь подписи с полем MUI делает сам
function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  placeholder = '',
  as = 'input'
}) {
  const isTextarea = as === 'textarea';

  return (
    <TextField
      id={`order-${name}`}
      label={label}
      name={name}
      type={isTextarea ? undefined : type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error || ' '}
      multiline={isTextarea}
      minRows={isTextarea ? 4 : undefined}
      fullWidth
      sx={{ bgcolor: 'background.paper' }}
    />
  );
}

export default FormField;
