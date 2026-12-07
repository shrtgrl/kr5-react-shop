import { Link, NavLink } from 'react-router-dom';

function Header({ cartCount }) {
  const getLinkClassName = ({ isActive }) =>
    isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link';

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <Link className="site-header__logo" to="/">
            HeartBeat
          </Link>
          <p className="site-header__tagline">Магазин виниловых пластинок на React.</p>
        </div>

        <nav className="site-nav" aria-label="Основная навигация">
          <NavLink to="/" className={getLinkClassName} end>
            Главная
          </NavLink>
          <NavLink to="/catalog" className={getLinkClassName}>
            Каталог
          </NavLink>
          <NavLink to="/order" className={getLinkClassName}>
            Заявка
          </NavLink>
          <NavLink to="/cart" className={getLinkClassName}>
            Корзина
            {cartCount > 0 && (
              <span className="site-nav__badge" aria-label={`товаров: ${cartCount}`}>
                {cartCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
