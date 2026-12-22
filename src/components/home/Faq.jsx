import React, { useState } from "react";
import styles from "./Faq.module.css";

export const faqs = [
  {
    question: "Which is the best matriculation school in Thanjavur for quality education?",
    answer: "Morning Star Matriculation School (MSMS), established in 1994, is a trusted choice for quality education in Thanjavur. The school focuses on academic excellence, holistic development, experienced faculty, modern teaching methods, and value-based learning. Its student-friendly environment helps children develop the knowledge, confidence, creativity, and skills needed for a successful future.",
  },
  {
    question: "Why is Morning Star Matriculation School one of the preferred schools in Thanjavur?",
    answer: "Morning Star Matriculation School is a preferred choice among schools in Thanjavur because of its experienced educators, student-friendly learning environment, digital learning facilities, flexible curriculum, and emphasis on moral values. The school combines traditional educational values with modern teaching practices to support students' academic and personal development.",
  },
  {
    question: "What is the admission process at Morning Star Matriculation School, Thanjavur?",
    answer: "The admission process at Morning Star Matriculation School, Thanjavur, begins with an offline application form available at the school office. Parents can visit the campus or contact the school administration to understand the admission requirements, age eligibility, and necessary documents. Early applications are encouraged as seats are limited for each academic year.",
  },
  {
    question: "Which syllabus does Morning Star Matriculation School in Thanjavur follow?",
    answer: "Morning Star Matriculation School in Thanjavur follows the Tamil Nadu State Board curriculum. The academic programme provides a strong foundation in core subjects while incorporating co-curricular activities, creative learning, and critical thinking. This balanced approach prepares students for higher education, competitive examinations, and future challenges.",
  },
  {
    question: "What are the facilities available at Morning Star Matriculation School, Thanjavur?",
    answer: "Morning Star Matriculation School provides a range of educational and student-support facilities, including well-equipped classrooms, smart boards, science and computer laboratories, a well-stocked library, a spacious playground, CCTV surveillance, and school transportation. The school also encourages digital learning, extracurricular activities, and personalized academic support.",
  },
  {
    question: "Does Morning Star School in Thanjavur provide transportation facilities for students?",
    answer: "Morning Star Matriculation School provides safe and reliable transportation facilities across major areas in and around Thanjavur. The school buses are equipped with GPS tracking and CCTV cameras to support student safety and monitoring. Transport routes and schedules are planned to provide convenience for students and parents.",
  },
  {
    question: "What makes Morning Star Matriculation School a good choice for children's holistic development?",
    answer: "Morning Star Matriculation School focuses on holistic education by combining academic learning, extracurricular activities, moral values, creativity, and personal development. Through experienced teachers, interactive classrooms, and a nurturing environment, the school encourages children to become confident, responsible, compassionate, and independent learners.",
  },
  {
    question: "Does Morning Star Matriculation School offer digital learning and smart classroom facilities?",
    answer: "Yes, Morning Star Matriculation School promotes digital learning through smart boards, interactive classroom experiences, and modern educational tools. These technology-supported teaching methods make lessons more engaging, accessible, and enjoyable while helping students understand concepts effectively.",
  },
  {
    question: "How does Morning Star Matriculation School support students' academic excellence and extracurricular development?",
    answer: "Morning Star Matriculation School supports academic excellence through its structured Tamil Nadu State Board curriculum, experienced faculty, engaging teaching methods, and personalized academic guidance. Along with classroom learning, the school encourages co-curricular activities, creativity, critical thinking, and participation in extracurricular programmes to support all-round student development.",
  },
  {
    question: "What is the fee structure for admission to Morning Star Matriculation School in Thanjavur?",
    answer: "For information about the admission fee and annual fee structure at Morning Star Matriculation School, Thanjavur, parents are encouraged to contact the school administration or visit the school office directly. The administration can provide the latest fee details, admission requirements, and other relevant information for the academic year.",
  },
];

const FaqAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className={styles.accordionWrapper}>
        <h2 className={styles.faqtitle}>Frequently Asked Questions</h2>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className={`${styles.accordionItem} ${
            activeIndex === index ? styles.active : ""
          }`}
        >
          <button
            className={styles.accordionHeader}
            onClick={() => toggleIndex(index)}
          >
            <span>{faq.question}</span>
            <span className={styles.icon}>{activeIndex === index ? "−" : "+"}</span>
          </button>
          {activeIndex === index && (
            <div className={styles.accordionContent}>
              <p>{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FaqAccordion;
