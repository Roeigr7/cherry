import React from 'react';
import './Products.css';
import { PRODUCTS_TEXTS } from '../constants/productsTexts';
import { PRODUCTS_DATA } from '../constants/productsData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay';

// Import product images
import product1 from '../assets/1.png';
import product2 from '../assets/2.png';
import product3 from '../assets/3.png';
import product4 from '../assets/4.png';
import product5 from '../assets/5.png';
import product6 from '../assets/6.png';
import product7 from '../assets/7.png';
import product8 from '../assets/8.png';

const productImages = {
  '1.png': product1,
  '2.png': product2,
  '3.png': product3,
  '4.png': product4,
  '5.png': product5,
  '6.png': product6,
  '7.png': product7,
  '8.png': product8
};

function Products() {
  const ProductCard = ({ product }) => (
    <div className="product-card">
      <div className="product-image">
        <span className="product-badge">New</span>
        <img src={productImages[product.image]} alt={product.name} />
      </div>
      <div className="product-info">
          <div className="product-name">{product.name}</div>
          <div className="product-price">Price <span className="price-amount">{product.price}</span></div>
      </div>
    </div>
  );

  return (
    <section className="products">
      <div className="products-container">
        {/* Desktop Grid Layout */}
        <div className="products-grid desktop-grid">
          {PRODUCTS_DATA.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile Swiper Layout */}
        <div className="products-swiper mobile-swiper">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={8}
            slidesPerView={2.2}
            centeredSlides={false}
            grabCursor={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            className="products-swiper-container"
          >
            {PRODUCTS_DATA.map(product => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <button className="view-all-products">{PRODUCTS_TEXTS.viewAllProducts}</button>
      </div>
    </section>
  );
}

export default Products;
