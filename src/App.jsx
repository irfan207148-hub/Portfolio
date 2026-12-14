import { useEffect } from "react";
import Background from "./Background.jsx";

const email = "irfan207148@gmail.com";
const linkedin = "https://www.linkedin.com/in/muhammad-irfan-472b76391";
const github = "https://github.com/irfan207148-hub";
const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Three.js", "Python", "Git & GitHub"];

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("show", e.isIntersecting)),
      { threshold: 0.25 }
    );
    document.querySelectorAll("section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Background />

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <section id="home">
        <h1>Muhammad Irfan</h1>
        <p>Full Stack Developer | Learning Machine Learning and AI</p>
      </section>

      <section id="about">
        <div className="card">
          <h2>About Me</h2>
          <p>
            I’m a BS Computer Science student at HITEC University, Taxila. I work as a
            full stack developer, building websites from front end to back end.
            Right now, I’m learning Machine Learning and Artificial Intelligence.
          </p>
        </div>
      </section>

      <section id="skills">
        <div className="card">
          <h2>My Skills</h2>
          <div className="skills">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="card">
          <h2>My Projects</h2>
          <div className="project">
            <h3>3D Portfolio</h3>
            <p>My personal website with a space background and a 3D atom, built with React and Three.js.</p>
            <a className="button" href={`${github}/Portfolio`} target="_blank" rel="noreferrer">View on GitHub</a>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="card">
          <h2>Contact Me</h2>
          <p>Have a project or an opportunity? Send me a message.</p>
          <div className="links">
            <a className="button" href={`mailto:${email}`}>Email</a>
            <a className="button" href={github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="button" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </section>
    </main>
  );
}