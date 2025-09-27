import React, { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
    agree: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === "checkbox" ? checked : value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agree) {
      alert("Please agree to the terms and conditions.");
      return;
    }
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({
      name: "",
      email: "",
      company: "",
      service: "",
      message: "",
      agree: false
    });
  };

  return (
    <section className="py-5 bg-dark">
      <div 
        className="container py-5 d-flex flex-column align-items-center text-center" 
        style={{ backgroundColor: "rgba(53, 52, 55, 0.6)", borderRadius: "15px" }}
      >
        {/* Heading */}
        <h2 className="fw-bold mb-3 text-white">📞 Contact Us</h2>
        <p className="text-light mb-4">
          We’d love to hear from you! Whether you’re curious about our services, need support, or want to start a project, our team is ready to answer all your questions.
        </p>

        {/* Contact Form */}
        <div className="d-flex justify-content-center w-100">
          <div className="col-md-6">
            <div className="card shadow-sm p-4">
              <form onSubmit={handleSubmit}>

                {/* Name */}
                <div className="mb-3">
          
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  {/* <label className="form-label fw-bold">Email</label> */}
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {/* Company Name */}
                <div className="mb-3">
                  {/* <label className="form-label fw-bold">Company Name</label> */}
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your company name"
                  />
                </div>

                {/* Select Services */}
                <div className="mb-3">
                  {/* <label className="form-label fw-bold">Select Service</label> */}
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">-- Select a Service --</option>
                    <option value="web">Web Development</option>
                    <option value="app">App Development</option>
                    <option value="design">UI/UX Design</option>
                    <option value="marketing">Digital Marketing</option>
                  </select>
                </div>

                {/* Message */}
                <div className="mb-3">
                  {/* <label className="form-label fw-bold">Message</label> */}
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your message"
                    rows="5"
                    required
                  ></textarea>
                </div>

                {/* Checkbox */}
                <div className="form-check mb-3 text-start">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleChange}
                    className="form-check-input"
                    id="agreeTerms"
                  />
                  <label className="form-check-label" htmlFor="agreeTerms">
                    I agree to the <a href="/terms" className="text-primary">Terms & Conditions</a>
                  </label>
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn btn-primary fw-bold w-100">
                  Send Message
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

