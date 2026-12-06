import "../App.scss";

const SERVICES = [
  {
    id: "portfolio-website",
    title: "إنشاء موقع تعريفي مع لوحة تحكم خاصة لإدارة المحتوى",
    titleEn: "Create a Portfolio Website with a Content Management Dashboard",
    description:
      "موقع احترافي لعرض خدماتك وأعمالك بوضوح، مع لوحة تحكم سهلة لإدارة المحتوى.",
    descriptionEn:
      "Showcase your services and work on a polished website, then manage its content through an easy-to-use dashboard.",
    url: "https://khamsat.com/programming/portfolio-website/4514057-%D8%A5%D9%86%D8%B4%D8%A7%D8%A1-%D9%85%D9%88%D9%82%D8%B9-%D8%AA%D8%B9%D8%B1%D9%8A%D9%81%D9%8A-%D9%85%D8%B9-%D9%84%D9%88%D8%AD%D8%A9-%D8%AA%D8%AD%D9%83%D9%85-%D8%AE%D8%A7%D8%B5%D8%A9-%D9%84%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D9%88%D9%89",
  },
  {
    id: "landing-page",
    title: "انشاء صفحات هبوط الكترونيه جذابه و متجاوبة",
    titleEn: "Create Attractive, Responsive Landing Pages",
    description:
      "صفحة هبوط جذابة ومتجاوبة لعرض خدمتك، مصممة لتشجع الزوار على اتخاذ خطوة.",
    descriptionEn:
      "Present your offer with an engaging, responsive landing page designed to encourage visitors to take action.",
    url: "https://khamsat.com/designing/landing-page-design/4006908-%D8%A7%D9%86%D8%B4%D8%A7%D8%A1-%D8%B5%D9%81%D8%AD%D8%A7%D8%AA-%D9%87%D8%A8%D9%88%D8%B7-%D8%A7%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D9%87-%D8%AC%D8%B0%D8%A7%D8%A8%D9%87-%D9%88-%D9%85%D8%AA%D8%AC%D8%A7%D9%88%D8%A8%D8%A9",
  },
];

export default function Services({ language }) {
  const isArabic = language === "ar";

  return (
    <section className="services" id="services">
      <div className="services-inner">
        <div className="services-heading" data-reveal="up">
          <h1 className="services-title">
            {isArabic ? "خدماتي" : "Services"}
          </h1>
          <p className="services-subtitle">
            {isArabic
              ? "اختر الخدمة المناسبة لمشروعك"
              : "Choose the service that fits your project"}
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <article
              className="service-card"
              key={service.id}
              data-reveal="up"
              data-reveal-delay={index * 150}
            >
              <h2 className="service-card__title">
                {isArabic ? service.title : service.titleEn}
              </h2>
              <p className="service-card__description">
                {isArabic ? service.description : service.descriptionEn}
              </p>
              <a
                className="service-card__button"
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  isArabic
                    ? `اطلب خدمة: ${service.title}`
                    : `Order service: ${service.titleEn}`
                }
              >
                {isArabic ? "اطلب الخدمة" : "Order Service"}
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
