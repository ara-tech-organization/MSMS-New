import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Seo from '../components/Seo';
import Header from '../components/Header';
import AcademicHero from '../components/academics/AcademicHero';
import AcademicExcellence from '../components/academics/AcademicExcellence';
import Footer from '../components/Footer';

const Academic = () => {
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
        title="Academics | Morning Star Matriculation School (MSMS)"
        description="Explore academic programmes at Morning Star School, Thanjavur, featuring Tamil Nadu State Board education and engaging, student-focused learning."
        keywords="Primary Schools in Thanjavur, High Schools in Thanjavur, Tamil Nadu State Board Schools, Academic Excellence in Thanjavur, School Education in Thanjavur"
        path="/academics/"
      />
      <Header />

      <section data-aos="fade-up">
        <AcademicHero />
      </section>

      <section data-aos="fade-up" data-aos-delay="300">
        <AcademicExcellence />
      </section>

      <Footer />
    </>
  );
};

export default Academic;
