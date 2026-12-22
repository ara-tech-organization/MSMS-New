import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Seo from '../components/Seo';
import Header from '../components/Header';
import GalleryHero from '../components/gallery/GalleryHero';
import GalleryPics from '../components/gallery/GalleryPics';
import Footer from '../components/Footer';

const Gallery = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-out',
      once: true,
    });
  }, []);

  return (
    <>
      <Seo
        title="Gallery | Morning Star Matriculation School (MSMS)"
        description="Explore the Morning Star Matriculation School gallery featuring campus activities, celebrations, student events and memorable moments in Thanjavur."
        keywords="Morning Star School Gallery, School Photos in Thanjavur, School Events in Thanjavur, Student Activities, Morning Star Matriculation School Photos"
        path="/gallery/"
      />
      <Header />

      <section data-aos="fade-up">
        <GalleryHero />
      </section>

      <section data-aos="fade-up" data-aos-delay="200">
        <GalleryPics />
      </section>

      <Footer />
    </>
  );
};

export default Gallery;
