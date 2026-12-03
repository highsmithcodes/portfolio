import React from "react";
import "../../css/main.css";

const Experience: React.FC = () => {
  return (
    <div id="experience" className="pb-36">
      <div>
        {jobData.map((job, index) => {
          return (
            <div key={index} className="pb-6">
              <p className="text-lg">
                <a href={job.companyLink} target="_blank">
                  {job.company}
                  <i className="fa-solid fa-arrow-up-right-from-square text-sm pl-2"></i>
                </a>
              </p>
              <p className="font-bold">{job.jobTitle}</p>
              <div>{job.years}</div>
              <p className="opacity-80">{job.description}</p>
            </div>
          );
        })}
      </div>


    </div>
  );
};

export default Experience;


const jobData = [
  {
    company: "Midwest Tape",
    companyLink: "https://www.linkedin.com/company/midwesttape/",
    jobTitle: "Senior Engineer - Web",
    years: "2024 - Present",
    description: `Build and maintain web applications, cross-platform experiences, and internal analytics tools. Lead technical planning, mentor engineers, and deliver business-critical integrations, including OAuth, SSO, and Kotlin Multiplatform.`,
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Kotlin",
      "Python",
      "SQL",
      "AWS",
      "Redshift",
      "GitHub Actions",
      "CI/CD",
      "Zustand",
      "TanStack Query",
    ],
  },
  {
    company: "Twelve Three Media",
    companyLink: "https://www.linkedin.com/company/twelve-three-media/home/",
    jobTitle: "Lead Front-End Engineer",
    years: "2020 - 2024",
    description: `Led front-end development of responsive websites using WordPress, React, and Next.js. Built reusable components, introduced GitHub CI/CD pipelines and Playwright testing, and managed deployments, hosting, DNS, and technical SEO.`,
    skills: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "WordPress",
      "PHP",
      "GitHub Actions",
      "CI/CD",
      "Playwright",
      "REST APIs",
      "SEO",
    ],
  },
  {
    company: "MJBiz Daily",
    companyLink: "https://www.linkedin.com/company/mjbiz/home/",
    jobTitle: "Front-End Developer",
    years: "2019 - 2020",
    description: `Developed responsive website features, reusable UI components, and interactive experiences for marketing campaigns and landing pages. Supported production releases, integrations, and ongoing website improvements.`,
    skills: [
      "HTML/CSS/Sass",
      "JavaScript",
      "React",
      "PHP",
      "WordPress",
      "D3.js",
      "APIs",
      "Jest",
    ],
  },
  {
    company: "Cision",
    companyLink: "https://www.linkedin.com/company/cision/",
    jobTitle: "Front-End Developer",
    years: "2017 - 2019",
    description: `Developed responsive, WCAG AA-compliant client websites and reusable component systems, improving accessibility, maintainability, and consistency across projects.`,
    skills: [
      "HTML/CSS/Sass",
      "JavaScript",
      "React",
      "PHP",
      "jQuery",
      "Accessibility",
    ],
  },
  {
    company: "Church of Merch",
    companyLink: "https://www.linkedin.com/company/church-of-merch/",
    jobTitle: "Front-End Developer",
    years: "2016 - 2017",
    description: `Led end-to-end development of WordPress e-commerce websites, building reusable templates and custom functionality while managing front-end implementation and performance.`,
    skills: [
      "HTML/CSS/Sass",
      "JavaScript",
      "jQuery",
      "PHP",
      "WordPress",
      "WooCommerce",
    ],
  },
];

