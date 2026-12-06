import "../App.scss";
import { FaHtml5, FaCss3Alt, FaReact, FaPython , FaSass , FaPhp , FaLaravel  } from "react-icons/fa";
import { SiJavascript, SiMysql, SiBootstrap } from "react-icons/si";

const SKILLS = [
  {
    id: "html",
    name: "HTML",
    description: "Structure clear, accessible web pages.",
    descriptionAr: "أستخدمه لبناء هيكل صفحات ويب واضحة وسهلة الوصول.",
    icon: <FaHtml5 />,
    color: "#e34c26",
  },
  {
    id: "css",
    name: "CSS",
    description: "Style pages and create responsive layouts.",
    descriptionAr: "أستخدمه لتنسيق الصفحات وإنشاء تصميمات متجاوبة.",
    icon: <FaCss3Alt />,
    color: "#264de4",
  },
  {
    id: "javascript",
    name: "JavaScript",
    description: "Add interactivity and dynamic behavior to websites.",
    descriptionAr: "أستخدمه لإضافة التفاعل والسلوك الديناميكي للمواقع.",
    icon: <SiJavascript />,
    color: "#f0db4f",
  },
  {
    id: "react",
    name: "React",
    description: "Build reusable components and interactive interfaces.",
    descriptionAr: "أستخدمه لبناء مكونات قابلة لإعادة الاستخدام وواجهات تفاعلية.",
    icon: <FaReact />,
    color: "#61dafb",
  },
  {
    id: "sql",
    name: "SQL",
    description: "Query and manage data in relational databases.",
    descriptionAr: "أستخدمه للاستعلام عن البيانات وإدارتها في قواعد البيانات.",
    icon: <SiMysql />,
    color: "#f29111",
  },
  {
    id: "bootstrap",
    name: "BootStrap",
    description: "Build responsive layouts with ready-made UI components.",
    descriptionAr: "أستخدمه لبناء تصميمات متجاوبة بمكونات جاهزة.",
    icon: <SiBootstrap />,
    color: "#7952b3",
  },
  {
    id: "python",
    name: "Python",
    description: "Write scripts and develop general-purpose applications.",
    descriptionAr: "أستخدمه لكتابة السكربتات وتطوير تطبيقات متعددة الاستخدامات.",
    icon: <FaPython />,
    color: "#006effff",
  },
  {
    id: "sass",
    name: "Sass",
    description: "Organize CSS with variables and reusable styles.",
    descriptionAr: "أستخدمه لتنظيم CSS بالمتغيرات والأنماط القابلة لإعادة الاستخدام.",
    icon: <FaSass />,
    color: "rgb(250, 6, 189)"
  },
  {
    id: "php",
    name: "PHP",
    description: "Handle server-side logic and dynamic web content.",
    descriptionAr: "أستخدمه لمعالجة المنطق الخلفي ومحتوى الويب الديناميكي.",
    icon: <FaPhp />,
    color: "rgb(201, 6, 250)"
  },
  {
    id: "laravel",
    name: "Laravel",
    description: "Structure PHP applications and build web APIs.",
    descriptionAr: "أستخدمه لتنظيم تطبيقات PHP وبناء واجهات API.",
    icon: <FaLaravel />,
    color: "rgb(250, 6, 6)"
  }
];

export default function Skills({ language }) {
  const isArabic = language === "ar";

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div id="text" data-reveal="up">
          <h1>{isArabic ? "مهاراتي" : "Skills"}</h1>
          <p className="skills-subtitle">
            {isArabic
              ? "كيف أستخدم هذه التقنيات"
              : "How I use these technologies"}
          </p>
        </div>
        <br />
        <div id="container-skills">
          {SKILLS.map((skill, index) => (
            <div
              className="skill"
              id={skill.id}
              key={skill.id}
              data-reveal="up"
              data-reveal-delay={index * 100}
            >
              <div className="skill-heading">
                <span className="skill-icon" style={{ color: skill.color }}>
                  {skill.icon}
                </span>
                <p>{skill.name}</p>
              </div>
              <span className="skill-description">
                {isArabic ? skill.descriptionAr : skill.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
