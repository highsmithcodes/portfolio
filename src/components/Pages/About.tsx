import React from "react";
import "../../css/main.css";

const About: React.FC = () => {
  return (
    <div id="about" className="pt-32">
      <div className="flex flex-col justify-start align-start text-left pb-36">
        <div className="pb-4">
          <div className="text-4xl font-bold">Ezra Highsmith</div>
          <div className="text-lg py-2">
            Senior Software Engineer
          </div>
          <ul className="flex flex-row space-x-3 flex-wrap">
            <li>
              <a href="https://github.com/highsmithcodes" target="_blank">
                <i className="fab fa-github text-emerald-900"></i>
              </a>
            </li>
            <li>
              <a href="mailto: ezrahighsmith@gmail.com" target="_blank">
                <i className="fa-solid fa-envelope text-emerald-900"></i>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ezra-highsmith-07a04787/"
                target="_blank"
              >
                <i className="fa-brands fa-linkedin text-emerald-900"></i>
              </a>
            </li>
          </ul>
        </div>

        <p className="opacity-80">
          Hey! I'm a Senior Software Engineer with <span className="font-bold">12</span> years of experience building high-performance web applications, scalable architectures, and cross-platform solutions.
        </p>
        <p className="opacity-80 pt-2">
          I enjoy solving complex technical problems, designing maintainable systems, improving application performance, and finding better ways to build and ship software. My experience spans frontend and backend development, API integrations, CI/CD, automated testing, accessibility, SEO, and SQL/Python data pipelines.
        </p>
        <p className="opacity-80 pt-2">
          I'm typically working with React, TypeScript, Next.js, Node.js, Kotlin, Python, and SQL. I enjoy exploring new technologies, working across the stack, and turning complex ideas into reliable, practical solutions.
        </p>
      </div>
    </div>
  );
};

export default About;
