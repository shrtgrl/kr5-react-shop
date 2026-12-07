import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart, getQuantity }) {
  if (products.length === 0) {
    return (
      <p className="products-empty">
        По выбранным условиям пластинки не найдены.
      </p>
    );
  }

  return (
    <section className="products-section" aria-label="Список пластинок">
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            cartQuantity={getQuantity(product.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
