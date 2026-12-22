import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Seo from '../components/Seo';

import Header from '../components/Header';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import ChooseUs from '../components/home/ChooseUs';
import Footer from '../components/Footer';
import Facilities from '../components/home/StaffPortalSection';
import FaqAccordion, { faqs } from '../components/home/Faq';
import CoreValues from '../components/home/CoreValues';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const Home = () => {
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
        title="Best Matriculation Schools in Thanjavur | Morning Star Matriculation School (MSMS)"
        description="Explore the Best Matriculation Schools in Thanjavur and discover how Morning Star School nurtures young minds through quality education and holistic learning."
        keywords="Matriculation Schools in Thanjavur, Best Matriculation Schools in Thanjavur, Best Matriculation School in Thanjavur, Best Schools in Thanjavur, Top Schools in Thanjavur, CBSE Schools in Thanjavur, Higher Secondary Schools in Thanjavur, High Schools in Thanjavur, Nursery Schools in Thanjavur, Primary Schools in Thanjavur, English Medium Schools in Thanjavur, School Admission in Thanjavur, Best Matriculation School for Kids in Thanjavur, Affordable Schools in Thanjavur, Private Schools in Thanjavur, LKG Admission in Thanjavur, UKG Admission in Thanjavur, Class 1 Admission in Thanjavur, State Board Schools in Thanjavur, Co-Educational Schools in Thanjavur"
        path="/"
      >
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Seo>

      <Header />
      <main>
        <section data-aos="fade-up">
          <HeroSection />
        </section>
        <section data-aos="fade-up">
          <AboutSection />
        </section>
        <section data-aos="fade-up">
          <Facilities />
        </section>
        <section data-aos="fade-up">
          <CoreValues />
        </section>
        <section data-aos="fade-up">
          <ChooseUs />
        </section>
        <section data-aos="fade-up">
          <FaqAccordion />
        </section>
        <Footer />
      </main>
    </>
  );
};

export default Home;