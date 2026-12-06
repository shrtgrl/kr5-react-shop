import ProductCard from './ProductCard';

function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="products-empty">Пластинки не найдены.</p>;
  }

  return (
    <section className="products-section" aria-labelledby="products-title">
      <h2 id="products-title">Каталог пластинок</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
