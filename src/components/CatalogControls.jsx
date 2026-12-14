import SearchIcon from '@mui/icons-material/Search';
import {
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField
} from '@mui/material';
import { categories } from '../data/categories';

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  return (
    <Paper
      component="section"
      aria-label="Управление каталогом"
      sx={{
        p: 2,
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' },
        gap: 2,
        bgcolor: '#ffe9d1'
      }}
    >
      <TextField
        id="catalog-search"
        label="Поиск пластинки"
        type="search"
        placeholder="Исполнитель или альбом"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        sx={{ bgcolor: 'background.paper' }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }
        }}
      />

      <FormControl sx={{ bgcolor: 'background.paper' }}>
        <InputLabel id="category-filter-label">Жанр</InputLabel>
        <Select
          labelId="category-filter-label"
          id="category-filter"
          label="Жанр"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value="all">Все жанры</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.value} value={category.value}>
              {category.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ bgcolor: 'background.paper' }}>
        <InputLabel id="sort-select-label">Сортировка</InputLabel>
        <Select
          labelId="sort-select-label"
          id="sort-select"
          label="Сортировка"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
        </Select>
      </FormControl>
    </Paper>
  );
}

export default CatalogControls;
