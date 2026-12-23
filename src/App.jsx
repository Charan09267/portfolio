import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, ExternalLink, Code2, Layers3, Database, Cloud, Terminal, Cpu } from "lucide-react";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import { profile, skills, projects, achievements } from "./data/portfolio";

const icons = [Code2, Layers3, Terminal, Cpu, Database, Cloud, Code2];

function ProjectVisual({ type, number }) {
  return (
    <div className={`project-visual ${type}`} aria-label={`${type} project preview placeholder`}>
      <div className="visual-top"><span>{number} / PROJECT</span><span className="visual-dot" /></div>
      {type === "preparena" && (
        <div className="interview-scene"><div className="interview-window"><div className="interview-window-top"><i /><i /><i /><span>PREPARENA � MOCK INTERVIEW</span></div><div className="interview-call"><div className="interview-person interviewer"><i /><span /></div><div className="interview-person candidate"><i /><span /></div><div className="interview-call-label">BEHAVIORAL ROUND <b>12:48</b></div></div><div className="interview-controls"><i /><i /><i /><b>END</b></div></div><div className="interview-note"><span>QUESTION 04</span><strong>Tell me about a<br />challenge you solved.</strong><i /><i /></div></div>
      )
    }
      {type === "lecture" && (
        <div className="lecture-scene"><div className="lecture-screen"><div className="lecture-screen-top"><span>LIVE LECTURE</span><i /></div><div className="lecture-slide"><span>INTRODUCTION TO</span><strong>DATA<br />STRUCTURES</strong><div className="lecture-slide-lines"><i /><i /><i /></div></div><div className="lecture-controls"><i /><i /><b /></div></div><div className="lecture-student student-one"><i /><span /></div><div className="lecture-student student-two"><i /><span /></div><div className="lecture-rec-badge"><i /> RECORDING</div></div>
      )}
      {type === "wallet" && (
        <div className="wallet-card"><span>AVAILABLE BALANCE</span><strong>₹ 24,850.00</strong><div className="wallet-bars"><i /><i /><i /><i /><i /></div></div>
      )}
      <span className="visual-caption">PROJECT PREVIEW</span>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
            <h1>Hi, I'm <span>Charan Immati.</span></h1>
            <p className="hero-role">Software Engineer</p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <div className="photo-frame">
              <img src="/images/profile.png" alt="Charan Immati" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <div className="photo-placeholder"><span>CI</span><small>ADD YOUR PHOTO</small></div>
            </div>
            <div className="photo-note">Curious by nature. <br />Engineering by choice.</div>
          </div>
          <div className="hero-index">01 — 06</div>
        </section>

        <section id="about" className="section-wrap content-section">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Building with purpose." />
          <div className="about-grid">
            <p className="about-lead">I'm a Computer Science undergraduate interested in designing and building dependable software.</p>
            <div className="about-body">
              <p>My work spans backend engineering, full-stack applications, and distributed systems. I enjoy understanding how components fit together and turning ideas into practical, maintainable solutions.</p>
              <p>I'm currently pursuing my B.Tech in Computer Science and Engineering at Narsimha Reddy Engineering College, Hyderabad, and continually strengthening my engineering fundamentals through projects and problem solving.</p>
              <a className="inline-link" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap content-section skills-section">
          <SectionHeading eyebrow="MY TOOLKIT" title="Technologies I work with." description="A selection of tools and technologies I use to design, build, and improve applications." />
          <div className="skills-grid">
            {skills.map((group, index) => {
              const Icon = icons[index] || Code2;
              return <article className="skill-card" key={group.category}>
                <div className="skill-icon"><Icon size={19} strokeWidth={1.7} /></div>
                <h3>{group.category}</h3>
                <div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>;
            })}
          </div>
        </section>

        <section id="projects" className="section-wrap content-section projects-section">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects I've built." description="A few projects where I've applied engineering concepts to solve practical problems." />
          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-info">
                  <p className="project-number">/{project.number}</p>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className="tech-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-links">
                    <a className="project-link" href={project.github} target="_blank" rel="noreferrer">GitHub repository <ExternalLink size={15} /></a>
                    {project.liveDemo && <a className="project-link" href={project.liveDemo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>}
                  </div>
                </div>
                <ProjectVisual type={project.visual} number={project.number} />
              </article>
            ))}
          </div>
        </section>

        <section id="achievements" className="section-wrap content-section achievements-section">
          <SectionHeading eyebrow="MILESTONES" title="Learning, measured." description="Some milestones from my continued learning and problem-solving journey." />
          <div className="achievement-grid">
            {achievements.map((item) => <article className="achievement-card" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></article>)}
          </div>
          <p className="education-line"><span>EDUCATION</span> B.Tech, Computer Science & Engineering <i>·</i> Narsimha Reddy Engineering College <i>·</i> Expected 2027</p>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-wrap contact-inner">
            <SectionHeading eyebrow="GET IN TOUCH" title="Have a project in mind?" description="I'm open to connecting with developers, teams, and opportunities where I can contribute and keep growing." />
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={22} /></a>
            <div className="contact-bottom"><span>Hyderabad, India</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div>
          </div>
        </section>
      </main>
      <footer className="footer"><span>© {new Date().getFullYear()} Charan Immati</span><span>Designed & built with care.</span><a href="#home">Back to top ↑</a></footer>
    </>
  );
}

export default App;
