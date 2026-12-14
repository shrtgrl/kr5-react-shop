import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Button, IconButton } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice, getFinalPrice } from '../utils/priceUtils';

const AUTOPLAY_DELAY = 5000;

function HeroSlider({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slidesCount = slides.length;

  // Автопрокрутка: каждые 5 секунд показываем следующий слайд.
  // При наведении мыши (isPaused) таймер не запускается.
  useEffect(() => {
    if (isPaused || slidesCount < 2) {
      return;
    }

    const timerId = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % slidesCount);
    }, AUTOPLAY_DELAY);

    // Очистка: старый таймер удаляется перед запуском нового
    return () => {
      clearInterval(timerId);
    };
  }, [isPaused, slidesCount, activeIndex]);

  if (slidesCount === 0) {
    return null;
  }

  function showPrevious() {
    setActiveIndex((prevIndex) => (prevIndex - 1 + slidesCount) % slidesCount);
  }

  function showNext() {
    setActiveIndex((prevIndex) => (prevIndex + 1) % slidesCount);
  }

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="Скидки недели"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Лента слайдов сдвигается влево на activeIndex * 100% */}
      <div
        className="hero-slider__track"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((product, index) => (
          <article
            className="hero-slide"
            key={product.id}
            aria-roledescription="slide"
            aria-label={`${index + 1} из ${slidesCount}`}
            aria-hidden={index !== activeIndex}
          >
            <div className="hero-slide__content">
              <p className="hero-slide__label">Скидка {product.discountPercent}%</p>
              <h2 className="hero-slide__title">{product.title}</h2>
              <p className="hero-slide__text">{product.description}</p>
              <p className="hero-slide__price">
                {formatPrice(getFinalPrice(product))}
                <s>{formatPrice(product.price)}</s>
              </p>
              <Button
                component={Link}
                to={`/catalog/${product.id}`}
                variant="contained"
                color="secondary"
                size="large"
                tabIndex={index === activeIndex ? 0 : -1}
              >
                Смотреть пластинку
              </Button>
            </div>

            <img
              className="hero-slide__image"
              src={`${import.meta.env.BASE_URL}${product.image}`}
              alt={`Обложка пластинки ${product.title}`}
              width="800"
              height="800"
            />
          </article>
        ))}
      </div>

      <IconButton
        className="hero-slider__arrow hero-slider__arrow--prev"
        aria-label="Предыдущий слайд"
        onClick={showPrevious}
      >
        <ChevronLeftIcon />
      </IconButton>
      <IconButton
        className="hero-slider__arrow hero-slider__arrow--next"
        aria-label="Следующий слайд"
        onClick={showNext}
      >
        <ChevronRightIcon />
      </IconButton>

      <div className="hero-slider__dots">
        {slides.map((product, index) => (
          <button
            key={product.id}
            className={
              index === activeIndex
                ? 'hero-slider__dot hero-slider__dot--active'
                : 'hero-slider__dot'
            }
            type="button"
            aria-label={`Показать слайд ${index + 1}`}
            aria-current={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;
