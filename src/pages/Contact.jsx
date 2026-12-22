import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Seo from '../components/Seo';
import Header from '../components/Header';
import ContactHero from '../components/contact/ContactHero';
import Contactus from '../components/contact/ContactUs';
import Footer from '../components/Footer';

const Contact = () => {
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
        title="Contact | Morning Star Matriculation School (MSMS)"
        description="Contact Morning Star Matriculation School, Thanjavur, for admission enquiries, school information, fee details and assistance from our administration."
        keywords="Contact Morning Star Matriculation School, School Admissions in Thanjavur, School Contact Number Thanjavur, Best Matriculation Schools in Thanjavur, School Location Thanjavur"
        path="/contact/"
      />
      <Header />

      <section data-aos="fade-up">
        <ContactHero />
      </section>

      <section data-aos="fade-up" data-aos-delay="200">
        <Contactus />
      </section>

      <Footer />
    </>
  );
};

export default Contact;
