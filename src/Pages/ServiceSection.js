import React, { useState } from "react";
import ServiceCard from "../Components/ServiceCard";
import "./Service.css";

const Cards = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const services = [      
    {
      title: "Digital Marketing Services",
      summary: "Helping small businesses grow with strategic marketing solutions.",
      description: "Digital Marketing Services We specialise in helping small businesses grow through strategic, results-driven outsource marketing solutions.You can rely on our experienced SEO professionals to manage every aspect of your online presence—from technical SEO and content strategy to social media campaigns and PPC advertising. With a proven track record of delivering measurable growth for small business clients, we offer flexible, cost-effective packages tailored to your goals. Outsource your marketing to a team you can trust, and let us focus on bringing you traffic, leads, and long-term success—while you focus on running your business."
    },
    {
      title: "Creative Website Design",
      summary: "Designing visually striking, user-friendly websites.",
      description: "Creative Website Design We design visually striking, user-friendly websites that not only look great but are built to perform. Our creative website design services are tailored for businesses that want to stand out online, engage their audience, and drive conversions. Every website we create is fully responsive, SEO-optimised, and designed with your brand identity and business goals in mind. Whether you're starting from scratch or refreshing your existing site, our expert designers and developers collaborate with you to deliver a high-performing website that supports long-term growth and leaves a lasting impression."
    },
    {
      title: "Search Engine Optimization",
      summary: "Grow sustainably online with strategic SEO services.",
      description: "Search Engine Optimization We deliver strategic Search Engine Optimization (SEO) services designed to help small businesses rank higher, attract the right audience, and grow sustainably online. Our team of SEO specialists uses ethical, data-driven techniques—ranging from technical audits and on-page optimisation to high-quality link building and local SEO—to improve your visibility on the major search engines. We don’t believe in one-size-fits-all; instead, we craft tailored SEO strategies aligned with your industry, competition, and business goals. With transparent reporting and measurable results, we ensure your business is found by the people who matter most—your future customers."
    },

     {
    title: "Digital Marketing Consultancy",
    summary: "Expert guidance, strategy, and real results for your business.",
    description: `Our Digital Marketing Consultancy service is designed to empower businesses with expert guidance, clear strategy, and real results. 
Whether you're launching a new brand or looking to improve existing campaigns, our consultants bring years of industry experience across SEO, PPC, content marketing, social media, and more. 
We take the time to understand your business, analyse your current digital performance, and build a tailored roadmap to help you achieve sustainable growth. 
With honest advice, strategic planning, and data-led insights, we act as your trusted partner—helping you make smarter marketing decisions that drive success.`
  },
  {
    title: "Copy Writing",
    summary: "Professional copywriting to give your brand a powerful voice.",
    description: `Our professional copywriting services are crafted to give small businesses a powerful voice online. 
Whether you need compelling website content, persuasive product descriptions, engaging blog posts, or optimised landing pages, our expert copywriters create content that speaks directly to your audience and drives action. 
Every word is written with SEO best practices in mind—helping your business rank higher on search engines while building trust and credibility with your visitors. 
Clear, consistent, and conversion-focused, our copy doesn’t just fill space—it builds your brand and boosts your bottom line.`
  },
  {
    title: "Google Ads",
    summary: "High-converting Google and Bing Ads campaigns for ROI.",
    description: `We create and manage high-converting Google and Bing Ads campaigns that help businesses generate quality leads and maximise ROI. 
Our certified PPC specialists craft tailored advertising strategies that put your brand in front of the right audience at the right time—whether it's through Search, Display, or Shopping ads. 
From keyword research and ad copywriting to bid optimisation and performance tracking, we handle every aspect of your campaign with precision and transparency.`
  }  

  ];

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-5 bg-dark pt-3 pb-3" style={{ backgroundColor: '#b6c7b6ff'}}>
      <div className="container ">
        <h2 className="fw-bold mb-5 text-center " style={{ color: '#399939ff'}}>Our Services</h2>
        <p className="text-center mb-5 " style={{ color: '#d8e9d8ff'}}>How our Growth Marketing Solutions Help Your Business Scale</p>

        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-md-4">
              <ServiceCard 
                title={service.title} 
                summary={service.summary}
                description={service.description} 
                isExpanded={expandedIndex === index}
                onToggle={() => handleToggle(index)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;
