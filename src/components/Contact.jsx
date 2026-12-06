// src/components/Contact.js
import "../App.scss";
import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Contact({ language }) {
  useScrollReveal();
  const isArabic = language === "ar";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) {
      tempErrors.name = isArabic ? "الاسم مطلوب." : "Name is required.";
    }
    if (!formData.email) {
      tempErrors.email = isArabic ? "البريد الإلكتروني مطلوب." : "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = isArabic
        ? "البريد الإلكتروني غير صالح."
        : "Email is invalid.";
    }
    if (!formData.message) {
      tempErrors.message = isArabic ? "الرسالة مطلوبة." : "Message is required.";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const whatsappMessage = isArabic
        ? `الاسم: ${formData.name}\nالبريد الإلكتروني: ${formData.email}\n\nالرسالة:\n${formData.message}`
        : `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      const whatsappUrl = `https://wa.me/201550610833?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div data-reveal="up">
          <h1 className="contact-title">
            {isArabic ? "تواصل معي" : "Contact Me"}
          </h1>
          <p className="contact-subtitle">
            {isArabic
              ? "أرسل لي رسالة مباشرة عبر واتساب."
              : "Send me a message directly on WhatsApp."}
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          data-reveal="up"
          data-reveal-delay="150"
        >
          <div className="form-group">
            <input
              type="text"
              placeholder={isArabic ? "اسمك" : "Your Name"}
              aria-label={isArabic ? "اسمك" : "Your Name"}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <input
              type="email"
              placeholder={isArabic ? "بريدك الإلكتروني" : "Your Email"}
              aria-label={isArabic ? "بريدك الإلكتروني" : "Your Email"}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <textarea
              placeholder={isArabic ? "رسالتك" : "Your Message"}
              aria-label={isArabic ? "رسالتك" : "Your Message"}
              rows="5"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className={errors.message ? "input-error" : ""}
            ></textarea>
            {errors.message && (
              <span className="error-text">{errors.message}</span>
            )}
          </div>

          <button type="submit" className="contact-btn">
            {isArabic ? "إرسال عبر واتساب" : "Send via WhatsApp"}
          </button>
        </form>
      </div>
    </section>
  );
}
