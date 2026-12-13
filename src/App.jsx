import { useEffect } from "react";
import Background from "./Background.jsx";

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Three.js", "Python", "Git & GitHub"];

export default function App() {
  // section screen par aaye to "show" class lagti hai
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("show", entry.isIntersecting);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll("#about, #skills").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Background />

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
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
            {skills.map((skill, i) => (
              <span key={skill} style={{ transitionDelay: `${i * 0.12}s` }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}