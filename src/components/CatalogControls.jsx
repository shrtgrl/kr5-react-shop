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
    <section className="catalog-controls" aria-label="Управление каталогом">
      <div className="catalog-controls__group">
        <label htmlFor="catalog-search">Поиск пластинки</label>
        <input
          id="catalog-search"
          className="catalog-controls__input"
          type="search"
          placeholder="Исполнитель или альбом"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="catalog-controls__group">
        <label htmlFor="category-filter">Жанр</label>
        <select
          id="category-filter"
          className="catalog-controls__select"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Все жанры</option>
          {categories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      <div className="catalog-controls__group">
        <label htmlFor="sort-select">Сортировка</label>
        <select
          id="sort-select"
          className="catalog-controls__select"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">По названию А–Я</option>
        </select>
      </div>
    </section>
  );
}

export default CatalogControls;
