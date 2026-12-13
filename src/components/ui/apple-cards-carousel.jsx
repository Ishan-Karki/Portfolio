import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { useOutsideClick } from '../../hooks/useOutsideClick';

/*
  Apple Cards Carousel, adapted from ui.aceternity.com (JSX, no Tailwind).
  Styles live in src/index.css under "Projects: Apple cards carousel" and read
  the site design tokens, so the cards follow the light / dark theme.
*/

const CarouselContext = createContext({ onCardClose: () => {} });

export const Carousel = ({ items, initialScroll = 0 }) => {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScrollability = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return undefined;

    el.scrollLeft = initialScroll;
    checkScrollability();

    el.addEventListener('scroll', checkScrollability, { passive: true });
    window.addEventListener('resize', checkScrollability);
    return () => {
      el.removeEventListener('scroll', checkScrollability);
      window.removeEventListener('resize', checkScrollability);
    };
  }, [initialScroll, checkScrollability, items.length]);

  const scrollBy = (delta) => carouselRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  const onCardClose = useCallback(() => {
    carouselRef.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, []);

  return (
    <CarouselContext.Provider value={{ onCardClose }}>
      <div className="ac">
        {items.length > 1 && (canScrollLeft || canScrollRight) && (
          <div className="ac-controls">
            <button
              type="button"
              className="arrow-btn"
              aria-label="Scroll projects left"
              disabled={!canScrollLeft}
              onClick={() => scrollBy(-360)}
            >
              <iconify-icon icon="ph:caret-left-bold"></iconify-icon>
            </button>
            <button
              type="button"
              className="arrow-btn"
              aria-label="Scroll projects right"
              disabled={!canScrollRight}
              onClick={() => scrollBy(360)}
            >
              <iconify-icon icon="ph:caret-right-bold"></iconify-icon>
            </button>
          </div>
        )}

        <div className="ac-viewport" ref={carouselRef} data-lenis-prevent>
          <div className="ac-track">
            {items.map((item, index) => (
              <div className="ac-slot" key={`project-card-${index}`}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

export const Card = ({ card, index }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const { onCardClose } = useContext(CarouselContext);
  const layoutId = `ac-card-${index}`;

  const handleClose = useCallback(() => {
    setOpen(false);
    onCardClose();
  }, [onCardClose]);

  const handleOutsideClick = useCallback(() => {
    if (open) handleClose();
  }, [open, handleClose]);

  useOutsideClick(containerRef, handleOutsideClick);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="ac-modal-root">
            <Motion.div
              className="ac-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <div className="ac-modal-layer">
              <button
                type="button"
                className="ac-close"
                aria-label={`Close ${card.title} details`}
                onClick={handleClose}
              >
                <iconify-icon icon="ph:x-bold"></iconify-icon>
              </button>

              <Motion.div
                ref={containerRef}
                layoutId={layoutId}
                className="ac-modal"
                role="dialog"
                aria-modal="true"
                aria-label={`${card.title} details`}
                data-lenis-prevent
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <BlurImage src={card.src} alt={card.alt || card.title} className="ac-modal-media" />
                <div className="ac-modal-head">
                  <p className="ac-card-kicker">{card.category}</p>
                  <h3 className="ac-modal-title">{card.title}</h3>
                </div>
                {card.content}
              </Motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      <Motion.button
        type="button"
        layoutId={layoutId}
        className="ac-card"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`View details for ${card.title}`}
      >
        <div className="ac-card-media">
          <BlurImage src={card.src} alt={card.alt || card.title} className="ac-card-img" />
        </div>
        <div className="ac-card-body">
          <p className="ac-card-kicker">{card.category}</p>
          <h3 className="ac-card-title">{card.title}</h3>
          {card.headline && <p className="ac-card-summary">{card.headline}</p>}
          <div className="ac-card-foot">
            <div className="ac-card-tags">
              {(card.tags || []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            <span className="ac-card-cta">
              Details
              <iconify-icon icon="ph:arrow-up-right-bold"></iconify-icon>
            </span>
          </div>
        </div>
      </Motion.button>
    </>
  );
};

/* Placeholder card for projects that are not published yet. */
export const UpcomingCard = ({ card }) => (
  <article className="ac-card is-upcoming" aria-label={`${card.title} — ${card.status}`}>
    <div className="ac-card-media">
      <div className="ac-placeholder">
        <span className="ac-placeholder-icon" aria-hidden="true">
          <iconify-icon icon="ph:terminal-window-bold"></iconify-icon>
        </span>
      </div>
    </div>
    <div className="ac-card-body">
      <p className="ac-card-kicker">{card.kicker}</p>
      <h3 className="ac-card-title">{card.title}</h3>
      <p className="ac-card-summary">{card.text}</p>
      <div className="ac-card-foot">
        <div className="ac-card-tags">
          <span className="tag is-muted">{card.status}</span>
        </div>
        <span className="ac-card-cta is-muted" aria-hidden="true">
          <iconify-icon icon="ph:clock-bold"></iconify-icon>
          Soon
        </span>
      </div>
    </div>
  </article>
);

export const BlurImage = ({ src, alt, className = '', ...rest }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`ac-image ${className}`.trim()}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={loaded ? 'is-loaded' : ''}
        {...rest}
      />
    </div>
  );
};
