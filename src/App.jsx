import { Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import { useCart } from './hooks/useCart';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';

function App() {
  // Корзина живёт в App, потому что нужна сразу нескольким страницам и шапке
  const cart = useCart();

  return (
    <div className="app">
      <Header cartCount={cart.totalCount} />

      <Routes>
        <Route
          path="/"
          element={<HomePage onAddToCart={cart.addToCart} getQuantity={cart.getQuantity} />}
        />
        <Route
          path="/catalog"
          element={
            <CatalogPage
              onAddToCart={cart.addToCart}
              getQuantity={cart.getQuantity}
              cartCount={cart.totalCount}
            />
          }
        />
        <Route
          path="/catalog/:productId"
          element={<ProductPage onAddToCart={cart.addToCart} getQuantity={cart.getQuantity} />}
        />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/cart" element={<CartPage cart={cart} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
