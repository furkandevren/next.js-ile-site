"use client";

import Image from "next/image";
import { FormEvent, useRef, useState } from "react";

const categories = [
  {
    title: "Moda",
    subtitle: "Koleksiyon",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
    large: true,
  },
  {
    title: "Ev & Yaşam",
    subtitle: "Tasarım",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=85",
  },
  {
    title: "Teknoloji",
    subtitle: "Yeni Nesil",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85",
  },
];

const products = [
  {
    name: "Aura Kulaklık",
    price: "₺3.299",
    badge: "Yeni",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Forma Çanta",
    price: "₺1.849",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Arc Gözlük",
    price: "₺1.299",
    oldPrice: "₺1.799",
    badge: "İndirim",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Nordic Saat",
    price: "₺2.499",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85",
  },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H7" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [cartItems, setCartItems] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const productGrid = useRef<HTMLDivElement>(null);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }

  function toggleFavorite(name: string) {
    const isFavorite = favorites.includes(name);
    setFavorites((current) =>
      isFavorite ? current.filter((item) => item !== name) : [...current, name],
    );
    showToast(isFavorite ? `${name} favorilerden çıkarıldı` : `${name} favorilere eklendi`);
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const query = String(form.get("query") ?? "").trim();
    showToast(query ? `"${query}" için arama başlatıldı` : "Aramak istediğiniz ürünü yazın");
  }

  function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    showToast("Bülten kaydınız oluşturuldu");
    event.currentTarget.reset();
  }

  function scrollProducts(direction: number) {
    productGrid.current?.scrollBy({ left: direction * 260, behavior: "smooth" });
  }

  return (
    <>
      <header className="header" id="top">
        {announcementVisible && (
          <div className="announcement">
            <p>750 TL üzeri siparişlerde ücretsiz kargo</p>
            <button
              className="announcement-close"
              type="button"
              aria-label="Duyuruyu kapat"
              onClick={() => setAnnouncementVisible(false)}
            >
              ×
            </button>
          </div>
        )}

        <nav className="navbar container" aria-label="Ana navigasyon">
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>

          <a className="brand" href="#top" aria-label="Vela Store ana sayfa">
            <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 4 34 12v16L20 36 6 28V12Z" fill="currentColor" />
              <path d="m12 14 8 14 8-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>VELA</span>
          </a>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`} id="main-menu">
            <li><a href="#new" onClick={() => setMenuOpen(false)}>Yeni Gelenler</a></li>
            <li><a href="#categories" onClick={() => setMenuOpen(false)}>Kategoriler</a></li>
            <li><a href="#featured" onClick={() => setMenuOpen(false)}>Çok Satanlar</a></li>
            <li><a href="#story" onClick={() => setMenuOpen(false)}>Hakkımızda</a></li>
          </ul>

          <div className="nav-actions">
            <button className="icon-button search-button" type="button" aria-label="Arama" onClick={() => setSearchOpen((current) => !current)}>
              <SearchIcon />
            </button>
            <button className="icon-button" type="button" aria-label="Favoriler">
              <HeartIcon />
            </button>
            <button className="icon-button cart-button" type="button" aria-label="Sepet">
              <CartIcon />
              <span className="cart-count" aria-label="Sepetteki ürün sayısı">{cartItems}</span>
            </button>
          </div>
        </nav>

        <div className={`search-panel ${searchOpen ? "open" : ""}`} aria-hidden={!searchOpen}>
          <form className="search-form container" role="search" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="site-search">Ürün ara</label>
            <input id="site-search" name="query" type="search" placeholder="Ürün, kategori veya marka ara" />
            <button type="submit">Ara</button>
          </form>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Yeni Sezon · 2026</p>
              <h1>Günlük yaşamın<br /><em>yeni ritmi.</em></h1>
              <p className="hero-text">Zamanını kolaylaştıran, tarzını tamamlayan seçili tasarım ve yenilikçi ürünler.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#featured">Alışverişe Başla</a>
                <a className="text-link" href="#categories">Koleksiyonu Keşfet <span>→</span></a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-wrap">
                <Image src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85" alt="Minimal saat modeli" fill sizes="(max-width: 760px) 68vw, 470px" priority />
              </div>
              <div className="floating-card">
                <span>Bu ayın favorisi</span>
                <strong>Nordic Saat</strong>
                <small>₺2.499</small>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits" aria-label="Hizmet avantajları">
          <div className="container benefit-grid">
            <article><span className="benefit-icon">01</span><div><strong>Ücretsiz Teslimat</strong><p>750 TL ve üzeri siparişlerde</p></div></article>
            <article><span className="benefit-icon">02</span><div><strong>Kolay İade</strong><p>30 gün içinde ücretsiz iade</p></div></article>
            <article><span className="benefit-icon">03</span><div><strong>Güvenli Ödeme</strong><p>Tüm kartlar için korumalı ödeme</p></div></article>
          </div>
        </section>

        <section className="categories section" id="categories">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Keşfet</p><h2>Favori kategoriler</h2></div>
              <a className="text-link" href="#featured">Tümünü Gör <span>→</span></a>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <a className={`category-card ${category.large ? "category-large" : ""}`} href="#featured" key={category.title}>
                  <Image src={category.image} alt={`${category.title} kategorisi`} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="category-label"><small>{category.subtitle}</small><strong>{category.title}</strong></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="products section" id="featured">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">En Çok Tercih Edilenler</p><h2>Çok satanlar</h2></div>
              <div className="product-controls" aria-label="Ürün kaydırma kontrolleri">
                <button type="button" className="slider-button" aria-label="Önceki ürünler" onClick={() => scrollProducts(-1)}>←</button>
                <button type="button" className="slider-button" aria-label="Sonraki ürünler" onClick={() => scrollProducts(1)}>→</button>
              </div>
            </div>

            <div className="product-grid" id="new" ref={productGrid}>
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image">
                    {product.badge && <span className={`product-badge ${product.badge === "İndirim" ? "sale" : ""}`}>{product.badge}</span>}
                    <button
                      className={`favorite-button ${favorites.includes(product.name) ? "active" : ""}`}
                      type="button"
                      aria-label={`${product.name} favorilere ekle`}
                      onClick={() => toggleFavorite(product.name)}
                    >
                      {favorites.includes(product.name) ? "♥" : "♡"}
                    </button>
                    <Image src={product.image} alt={product.name} fill sizes="(max-width: 480px) 78vw, (max-width: 980px) 50vw, 25vw" />
                    <button className="quick-add" type="button" onClick={() => { setCartItems((count) => count + 1); showToast(`${product.name} sepete eklendi`); }}>
                      Sepete Ekle
                    </button>
                  </div>
                  <div className="product-info">
                    <p>{product.name}</p>
                    <strong>{product.price} {product.oldPrice && <del>{product.oldPrice}</del>}</strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="story section" id="story">
          <div className="container story-grid">
            <div className="story-image">
              <Image src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85" alt="Vela mağaza içi" fill sizes="(max-width: 760px) 100vw, 58vw" />
            </div>
            <div className="story-content">
              <p className="eyebrow">Vela Hikayesi</p>
              <h2>Daha az, ama daha anlamlı.</h2>
              <p>İhtiyaçlarınıza gerçekten değer katan; özenle seçilmiş, uzun ömürlü ve zamansız ürünler sunuyoruz. Her ayrıntıda sadelik, kalite ve kullanım kolaylığı var.</p>
              <a className="button button-dark" href="#top">Bizimle Tanışın</a>
            </div>
          </div>
        </section>

        <section className="newsletter">
          <div className="container newsletter-inner">
            <div><p className="eyebrow">Vela Dünyası</p><h2>Yeni sezonu ilk sen keşfet.</h2></div>
            <form className="newsletter-form" onSubmit={submitNewsletter}>
              <label className="sr-only" htmlFor="email">E-posta adresin</label>
              <input id="email" type="email" placeholder="E-posta adresin" required />
              <button type="submit" aria-label="Abone ol">→</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top">
              <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M20 4 34 12v16L20 36 6 28V12Z" fill="currentColor" />
                <path d="m12 14 8 14 8-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>VELA</span>
            </a>
            <p>Günlük yaşam için<br />özenle seçilmiş ürünler.</p>
          </div>
          <div className="footer-links"><strong>Alışveriş</strong><a href="#featured">Yeni Gelenler</a><a href="#featured">Çok Satanlar</a><a href="#featured">İndirimler</a></div>
          <div className="footer-links"><strong>Destek</strong><a href="#top">Kargo & Teslimat</a><a href="#top">İade</a><a href="#top">Sık Sorulan Sorular</a></div>
          <div className="footer-links"><strong>Vela</strong><a href="#story">Hakkımızda</a><a href="#top">Mağazalar</a><a href="#top">İletişim</a></div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Vela Store</p>
          <div><a href="#top">Gizlilik</a><a href="#top">Kullanım Koşulları</a></div>
        </div>
      </footer>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
