import { useEffect, useState } from "react";
import Background from "./Background.jsx";

const email = "irfan207148@gmail.com";
const linkedin = "https://www.linkedin.com/in/muhammad-irfan-472b76391";
const github = "https://github.com/irfan207148-hub";

const roles = ["Full Stack Developer", "BS Computer Science Student", "Learning Machine Learning and AI"];
const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Three.js", "Python", "Git & GitHub"];

const projects = [
  {
    name: "3D Portfolio",
    text: "My personal website with a space background and a 3D atom, built with React and Three.js.",
    link: "https://github.com/irfan207148-hub/Portfolio",
  },
];

// typing effect
function Typing() {
  const [role, setRole] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[role].length;
    let delay = deleting ? 40 : 90;
    if (!deleting && length === full) delay = 1500; // thora rukta hai

    const timer = setTimeout(() => {
      if (!deleting && length === full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setRole((role + 1) % roles.length);
      } else setLength(length + (deleting ? -1 : 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [role, length, deleting]);

  return <p>{roles[role].slice(0, length)}|</p>;
}

// mouse ke saath card jhukta hai
const tilt = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(600px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg)`;
};
const reset = (e) => (e.currentTarget.style.transform = "");

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("show", entry.isIntersecting);
        });
      },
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
        <Typing />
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
          {projects.map((p) => (
            <div className="project" key={p.name} onPointerMove={tilt} onPointerLeave={reset}>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <a className="button" href={p.link} target="_blank" rel="noreferrer">View on GitHub</a>
            </div>
          ))}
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