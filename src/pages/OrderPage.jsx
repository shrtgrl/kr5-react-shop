import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

// Чтение черновика из localStorage (этап 5).
// Вызывается один раз — как начальное значение useState (lazy initializer, этап 12).
function loadDraft() {
  const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);

  if (!savedDraft) {
    return initialFormData;
  }

  try {
    const parsedDraft = JSON.parse(savedDraft);
    return { ...initialFormData, ...parsedDraft };
  } catch {
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    return initialFormData;
  }
}

function OrderPage() {
  const [formData, setFormData] = useState(loadDraft);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  // Сохранение черновика при каждом изменении формы (этап 6)
  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));

    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setMessageType('error');
      setFormMessage('Проверьте поля формы.');
      return;
    }

    console.table(formData);
    setMessageType('success');
    setFormMessage('Заявка подготовлена. Данные выведены в консоль.');

    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  function handleReset() {
    setFormData(initialFormData);
    setFormMessage('');
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  }

  return (
    <Stack component="section" spacing={3} sx={{ maxWidth: 720 }}>
      <Box>
        <Typography variant="h4" component="h2" gutterBottom>
          Заявка на пластинку
        </Typography>
        <Typography color="text.secondary">
          Заполните форму. Данные сохраняются как черновик в браузере.
        </Typography>
      </Box>

      <Paper
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ p: { xs: 2, md: 3 }, border: 1, borderColor: 'divider' }}
      >
        <Stack spacing={1}>
          <FormField
            label="Имя"
            name="name"
            value={formData.name}
            error={isSubmitted ? errors.name : ''}
            onChange={handleFieldChange}
            placeholder="Введите имя"
          />

          <FormField
            label="E-mail"
            name="email"
            type="email"
            value={formData.email}
            error={isSubmitted ? errors.email : ''}
            onChange={handleFieldChange}
            placeholder="example@mail.ru"
          />

          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={formData.phone}
            error={isSubmitted ? errors.phone : ''}
            onChange={handleFieldChange}
            placeholder="+7 999 000-00-00"
          />

          <FormField
            label="Комментарий"
            name="comment"
            value={formData.comment}
            error={isSubmitted ? errors.comment : ''}
            onChange={handleFieldChange}
            placeholder="Какие пластинки вас интересуют"
            as="textarea"
          />

          <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap', pt: 1 }}>
            <Button type="submit" variant="contained" size="large">
              Отправить заявку
            </Button>
            <Button type="button" variant="outlined" size="large" onClick={handleReset}>
              Очистить черновик
            </Button>
          </Stack>

          {formMessage && (
            <Alert severity={messageType} aria-live="polite" sx={{ mt: 2 }}>
              {formMessage}
            </Alert>
          )}
        </Stack>
      </Paper>
    </Stack>
  );
}

export default OrderPage;
