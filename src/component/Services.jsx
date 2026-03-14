import React from "react";
import "./Services.css";

const servicesData = [
  {
    title: "What We Offer",
    description:
      "Bee Online deliver tailored digital marketing, MLM strategies, website development and AI/ML driven campaigns for your business",
    className: "yellow-card",
  },
  {
    title: "SEO",
    description:
      "We enhance your website's ranking, increase organic visibility, and drive targeted traffic using proven SEO strategies.",
    className: "white-card",
  },
  {
    title: "Performance Marketing",
    description:
      "Our data-driven paid marketing strategies ensure maximum ROI, optimized ad performance, and faster business growth.",
    className: "blue-card",
  },
  {
    title: "Website Development",
    description:
      "We develop modern, responsive, and fast websites tailored for your business, ensuring performance and brand alignment.",
    className: "white-card",
  },
  {
    title: "Website Maintenance",
    description:
      "From security updates to backups and optimization, our team ensures your website runs smoothly 24/7.",
    className: "blue-card",
  },
  {
    title: "UI/UX Design",
    description:
      "We deliver user-centered designs that improve digital experience, enhance engagement, and boost conversion rates.",
    className: "white-card",
  },
];

const Services = () => {
  return (
    <section className="bo-services-section">
       <h2 className="bo-section-title">What We Offer</h2>
      <div className="bo-services">
        {servicesData.map((service, index) => (
          <div key={index} className={`bo-service-card ${service.className}`}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#" className="bo-learn-more">
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;