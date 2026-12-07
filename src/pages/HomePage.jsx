import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <section className="home-page">
        <h2>Виниловые пластинки HeartBeat</h2>
        <p>
          Это SPA-версия магазина пластинок, который ранее был реализован на HTML, CSS и JavaScript.
          Хип-хоп, R&amp;B, рок и поп — новые релизы и классика на виниле.
        </p>

        <div className="home-page__actions">
          <Link className="button-link" to="/catalog">
            Перейти в каталог
          </Link>
          <Link className="button-link button-link--secondary" to="/order">
            Оставить заявку
          </Link>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
