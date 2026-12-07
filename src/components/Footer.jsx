import { Link } from 'react-router-dom';

// Год считаем один раз при загрузке модуля, а не при каждом рендере
const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__column">
          <Link className="site-footer__logo" to="/">
            HeartBeat
          </Link>
          <p>Виниловые пластинки: хип-хоп, R&amp;B, рок и поп.</p>
        </div>

        <nav className="site-footer__column" aria-label="Навигация в подвале">
          <h2 className="site-footer__title">Разделы</h2>
          <Link to="/catalog">Каталог</Link>
          <Link to="/order">Заявка</Link>
          <Link to="/cart">Корзина</Link>
        </nav>

        <div className="site-footer__column">
          <h2 className="site-footer__title">Контакты</h2>
          <a href="mailto:hello@heartbeat.shop">hello@heartbeat.shop</a>
          <a href="tel:+70000000000">+7 (000) 000-00-00</a>
          <p>Москва, учебный проект</p>
        </div>
      </div>

      <p className="site-footer__copyright">
        © {currentYear} HeartBeat · Тарланов Аслан, ЭФБО-03-25
      </p>
    </footer>
  );
}

export default Footer;
