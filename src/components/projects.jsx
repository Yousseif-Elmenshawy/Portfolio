import "../App.scss";
import useScrollReveal from "../hooks/useScrollReveal";
import imgOne from "../imgs/Screenshot 2026-04-02 200503.png";
import imgTwo from "../imgs/Screenshot 2026-04-02 200558.png";
import imgThree from "../imgs/Screenshot 2026-04-02 200629.png";
import imgFour from "../imgs/Edu.png"
import imgFive from "../imgs/brutal.png"
import imgSix from "../imgs/We_English.png"
import imgSeven from "../imgs/Port.png"
import { Link } from "react-router-dom";

const PROJECTS = [
  {
    id: "project-1",
    title: "TCS WE App",
    description:
      "A modern analytics dashboard built with React, featuring real-time charts and a clean dark UI.",
    descriptionAr:
      "لوحة تحكم تحليلية حديثة مبنية بـ React، تعرض الرسوم البيانية بواجهة داكنة أنيقة.",
    image: imgOne,
    liveUrl: "https://tcs-we.firebaseapp.com/",
    codeUrl: "#",
    tags: ["React", "CSS", "JavaScript"],
  },
  {
    id: "project-2",
    title: "Book Oasis project",
    description:"A landing page for a Cafe and Book store",
    descriptionAr: "صفحة هبوط لمقهى ومكتبة تجمع الكتب والقهوة في تجربة واحدة.",
    image: imgTwo,
    liveUrl: "https://book-oasis-22bc8.firebaseapp.com/",
    codeUrl: "https://github.com/Yousseif-Elmenshawy/Book-Oasis-Project",
  tags: ["HTML", "CSS", "JavaScript","Bootstrap","Firebase"],
  },
  {
    id: "project-3",
    title: "Nova X project",
    description:"A powerful landing page for tech company",
    descriptionAr: "صفحة هبوط عصرية لشركة تقنية.",
    image: imgThree,
    liveUrl: "https://templates-491e7-36c37.firebaseapp.com/",
    codeUrl: "https://github.com/Yousseif-Elmenshawy/Templates/tree/main/Template%202",
    tags: ["JavaScript", "HTML", "CSS"],
  },
  {
    id: "project-4",
    title: "EduSpher",
    description: "Educational platform that you can learn Programming , Network & Cyperscirty , Telecommunication , IT , AI , Digital art",
    descriptionAr: "منصة تعليمية لتعلم البرمجة والشبكات والأمن السيبراني والاتصالات والذكاء الاصطناعي والفنون الرقمية.",
    image: imgFour,
    liveUrl: "https://eduspher-699f6.web.app/",
    codeUrl: "https://github.com/Yousseif-Elmenshawy/EduSpher---WE-",
    tags: ["React","Sass","Firebase"]
  },
  {
    id: "project-5",
    title: "Brutal",
    description: "E-commerce for sale Shoes brands like Adidas , Nike , Puma and Shoes for Kids",
    descriptionAr: "متجر إلكتروني لبيع أحذية علامات تجارية مثل Adidas وNike وPuma وأحذية الأطفال.",
    image: imgFive,
    liveUrl: "https://e-commerce-gray-omega-60.vercel.app/",
    codeUrl: "https://github.com/Yousseif-Elmenshawy/E-commerc",
    tags: ["React","CSS","Bootstrap"]
  },
  {
    id: "project-6",
    title: "We ATS English hup",
    description: "This is a Website for learning English and improving your skills in English language",
    descriptionAr: "موقع لتعلم اللغة الإنجليزية وتطوير مهارات المستخدمين فيها.",
    image: imgSix,
    liveUrl: "https://weenglishhup.vercel.app/",
    codeUrl: "https://github.com/Yousseif-Elmenshawy/We-ATS-Portsaid-English-hup",
    tags: ["React","CSS","JavaScript"]
  },
  {
    id: "project-7",
    title: "Portfolio for Photographer",
    description: "This Portfolio for showcase Photographer project with CMS system",
    titleAr: "معرض أعمال لمصور",
    descriptionAr: "موقع لعرض أعمال مصور، مزود بنظام لإدارة المحتوى.",
    image: imgSeven,
    liveUrl: "https://portoflio-for-photoghrapher.vercel.app/",
    codeUrl: "#",
    tags: ["React","CSS","JavaScript","PHP"]
  },
];

export default function Projects({ language }) {
  useScrollReveal();
  const isArabic = language === "ar";

  return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        {/* ── Heading ── */}
        <div data-reveal="up">
          <h1 className="projects-title">
            {isArabic ? "مشاريعي" : "Projects"}
          </h1>
          <p className="projects-subtitle">
            {isArabic ? "أعمال قمت بتنفيذها" : "Things I have built"}
          </p>
        </div>

        {/* ── Cards grid ── */}
        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <div
              className="project-card"
              key={project.id}
              id={project.id}
              data-reveal="up"
              data-reveal-delay={index * 150}
            >
              {/* Image */}
              <div className="project-card__img-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card__img"
                />
                {/* Overlay with links */}
                <div className="project-card__overlay">
                  <Link
                    to={project.liveUrl}
                    className="project-card__btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {isArabic ? "معاينة مباشرة" : "Live Demo"}
                  </Link>
                  <Link
                    to={project.codeUrl}
                    className="project-card__btn project-card__btn--ghost"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {isArabic ? "عرض الكود" : "View Code"}
                  </Link>
                </div>
              </div>

              {/* Info */}
              <div className="project-card__body">
                <h3 className="project-card__title">
                  {isArabic ? project.titleAr || project.title : project.title}
                </h3>
                <p className="project-card__desc">
                  {isArabic ? project.descriptionAr : project.description}
                </p>
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
