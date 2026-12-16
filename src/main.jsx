import React from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin, ExternalLink, Code2, Smartphone, Database, Cpu, Menu, X, Download, GraduationCap } from 'lucide-react';
import './styles.css';

const profile = {
  name: 'Suthakaran Shanoorzan',
  role: 'Computer Engineering Undergraduate',
  location: 'Colombo, Sri Lanka',
  email: 'shanoorzan111@gmail.com',
  github: 'https://github.com/shanoor90',
  linkedin: 'https://www.linkedin.com/in/suthakaran-shanoorzan',
};

const projects = [
  {
    number: '01', title: 'Employee Management System', type: 'Individual · Full-Stack Web Application',
    description: 'A full-stack application for managing employee records, departments and application users, with search, pagination, employee-department assignments and a workforce dashboard.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Spring Security', 'JWT'],
    link: 'https://github.com/shanoor90/employee-management-system', label: 'GitHub repository', linkedin: profile.linkedin, icon: 'web'
  },
  {
    number: '02', title: 'FloodGuard – Flood Risk Visualizer', type: 'Group Project · Mobile Application',
    description: 'A mobile application concept that visualizes flood risk using environmental and location data, with risk assessment, SOS emergency alerts, location sharing and family safety monitoring.',
    stack: ['React Native', 'Expo', 'Node.js', 'Firebase', 'Open-Meteo API', 'GPS'],
    label: 'Group project', linkedin: profile.linkedin, icon: 'mobile'
  },
  {
    number: '03', title: '2D Game Development', type: 'Group Project · C++',
    description: 'A 2D game developed with object-oriented programming and SFML, featuring player movement, enemies, collision handling, health, combat, sound effects and a tile-based level editor.',
    stack: ['C++', 'SFML', 'Visual Studio', 'CMake', 'Git'],
    label: 'Group project', linkedin: profile.linkedin, icon: 'code'
  },
  {
    number: '04', title: 'Smart IoT Worker Safety System', type: 'Group Project · IoT & Mobile',
    description: 'An IoT-based high-rise construction worker safety system designed to monitor vital signs and detect falls or abnormal movement using wearable sensors and connected software.',
    stack: ['ESP32-S3', 'MAX30102', 'BMI160', 'React Native', 'Node.js', 'BLE'],
    label: 'Group project', linkedin: profile.linkedin, icon: 'iot'
  },
  {
    number: '05', title: 'Enterprise Data Quality Platform', type: 'In Progress · Data & Intelligence',
    description: 'An in-progress platform concept for profiling, validating and improving structured business datasets, with planned data cleaning, quality scoring, dashboards and machine-learning-based anomaly detection.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI', 'React', 'PostgreSQL'],
    label: 'In progress', linkedin: profile.linkedin, icon: 'data'
  }
];

const skillGroups = [
  { title: 'Programming Languages', icon: Code2, items: ['Java', 'C++', 'Python', 'JavaScript', 'TypeScript'] },
  { title: 'Web & Backend', icon: Code2, items: ['React.js', 'Node.js', 'Express.js', 'Spring Boot', 'Spring Security', 'HTML', 'CSS', 'REST APIs'] },
  { title: 'Mobile Development', icon: Smartphone, items: ['React Native', 'Expo'] },
  { title: 'Databases & Services', icon: Database, items: ['MySQL', 'Firebase'] },
  { title: 'Tools & Platforms', icon: Cpu, items: ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Visual Studio', 'Maven', 'XAMPP', 'phpMyAdmin'] },
  { title: 'Other Experience', icon: GraduationCap, items: ['OOP', 'Data Structures & Algorithms', 'Debugging', 'Software Testing Fundamentals', 'IoT', 'Sensor Integration', 'BLE', 'Wireshark', 'Proteus'] },
];

function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>{children}</motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Education', '#education'], ['Contact', '#contact']];
  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SHANOORZAN</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{nav.map(([name, href]) => <a key={name} href={href} onClick={closeMenu}>{name}</a>)}<a className="nav-cta" href={`mailto:${profile.email}`} onClick={closeMenu}>Let's talk <ArrowRight size={15}/></a></nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-grid" aria-hidden="true"><span/><span/><span/><span/><span/><span/><span/><span/><span/></div>
        <div className="hero-content">
          <Reveal><div className="eyebrow"><span className="status-dot"/> OPEN TO INTERNSHIP OPPORTUNITIES</div></Reveal>
          <Reveal delay={0.08}><h1>Building digital<br/><span>experiences</span> with code.</h1></Reveal>
          <Reveal delay={0.16}><p className="hero-lead">I'm <strong>{profile.name}</strong>, a Computer Engineering undergraduate interested in software engineering, full-stack development and building useful technology.</p></Reveal>
          <Reveal delay={0.24}><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17}/></a><a className="button button-ghost" href="/Suthakaran_Shanoorzan_CV.pdf" download>Download CV <Download size={16}/></a><a className="button button-ghost" href={`mailto:${profile.email}`}>Get in touch <Mail size={16}/></a></div><div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ExternalLink size={12}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ExternalLink size={12}/></a></div></Reveal>
          <Reveal delay={0.32}><div className="hero-meta"><span><MapPin size={15}/>{profile.location}</span><span className="meta-divider"/><span>University of Sri Jayewardenepura</span></div></Reveal>
        </div>
        <div className="hero-portrait-wrap"><div className="portrait-orbit portrait-orbit-one"/><div className="portrait-orbit portrait-orbit-two"/><div className="hero-portrait"><img src="/images/shanoorzan-profile.webp" alt="Professional portrait of Suthakaran Shanoorzan" /></div><div className="portrait-caption"><span className="status-dot"/> Computer Engineering · USJ</div><div className="portrait-chip portrait-chip-top">Full-Stack Development</div><div className="portrait-chip portrait-chip-bottom">Java · React · Spring Boot</div></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="section section-wrap" id="about">
        <Reveal><div className="section-kicker">01 / ABOUT ME</div><div className="section-heading-row"><h2>Curious by nature.<br/><span>Engineer by choice.</span></h2><p className="section-intro">I enjoy turning ideas into practical software — from web applications and mobile experiences to connected IoT systems.</p></div></Reveal>
        <div className="about-grid"><Reveal className="about-copy"><p>I'm a third-year Computer Engineering undergraduate at the <strong>University of Sri Jayewardenepura</strong>, minoring in Data Management. Through individual and group projects, I've gained hands-on experience across frontend, backend, mobile and hardware-integrated development.</p><p>I'm currently looking for an industrial internship where I can contribute, learn from experienced teams and strengthen my software engineering skills through real-world work.</p><div className="about-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a></div></Reveal>
          <Reveal delay={0.12} className="stat-panel"><div className="stat"><strong>3rd</strong><span>Year Computer Engineering</span></div><div className="stat"><strong>3.31<span>/4.00</span></strong><span>Current GPA</span></div><div className="stat"><strong>05</strong><span>Featured projects</span></div><div className="stat-note">Learning continuously. Building thoughtfully.</div></Reveal></div>
      </section>

      <section className="section section-alt" id="skills"><div className="section-wrap"><Reveal><div className="section-kicker">02 / TECHNICAL SKILLS</div><div className="section-heading-row"><h2>Tools of my<br/><span>trade.</span></h2><p className="section-intro">Technologies and concepts I've worked with across coursework and projects.</p></div></Reveal><div className="skills-grid">{skillGroups.map((group, i) => <Reveal key={group.title} delay={i * 0.05} className="skill-card"><div className="skill-card-head"><group.icon size={19}/><h3>{group.title}</h3></div><div className="tags">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></Reveal>)}</div></div></section>

      <section className="section section-wrap" id="projects"><Reveal><div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading-row"><h2>Things I've<br/><span>worked on.</span></h2><p className="section-intro">A selection of academic and personal projects that reflect my interests in software, mobile development, IoT and data.</p></div></Reveal><div className="projects-grid">{projects.map((project, i) => <Reveal key={project.number} delay={i * 0.045} className="project-card"><div className="project-card-top"><span className="project-number">{project.number} / 05</span><span className="project-type">{project.type}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tags project-tags">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><div className="project-card-bottom">{project.link ? <a href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`}><Github size={16}/> GitHub <ExternalLink size={13}/></a> : <span className="project-label">{project.label}</span>}<a href={project.linkedin} target="_blank" rel="noreferrer" aria-label={`LinkedIn profile and project posts for ${project.title}`}><Linkedin size={16}/> LinkedIn <ExternalLink size={13}/></a></div><details className="project-details"><summary>More about this project <ArrowDown size={13}/></summary><p>{project.description}</p><span>Technologies: {project.stack.join(' · ')}</span></details></Reveal>)}</div><p className="project-footnote">LinkedIn buttons open my profile, where project showcase posts are available. GitHub and live-demo links are included when a project-specific URL is available.</p></section>

      <section className="section section-alt" id="education"><div className="section-wrap"><Reveal><div className="section-kicker">04 / EDUCATION</div><div className="section-heading-row"><h2>Learning is<br/><span>the foundation.</span></h2></div></Reveal><Reveal className="education-card"><div className="education-icon"><GraduationCap size={25}/></div><div className="education-details"><div className="education-date">FEB 2024 — PRESENT</div><h3>University of Sri Jayewardenepura</h3><p>Bachelor of the Science of Engineering Honours in Computer Engineering (Reading)</p><span className="education-minor">Minor in Data Management</span></div><div className="education-gpa"><strong>3.31</strong><span>GPA / 4.00</span></div></Reveal></div></section>

      <section className="contact-section section-wrap" id="contact"><Reveal><div className="section-kicker">05 / GET IN TOUCH</div><div className="contact-panel"><div><p className="contact-overline">HAVE AN OPPORTUNITY OR AN IDEA?</p><h2>Let's build<br/><span>something meaningful.</span></h2><p className="contact-copy">I'm open to industrial internship opportunities and conversations about software, technology and collaboration.</p></div><div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}`}>Email me <ArrowUpRightIcon/></a><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a><div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a></div></div><div className="contact-glow"/></div></Reveal></section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHANOORZAN</span></a><span>Designed & built with care · © {new Date().getFullYear()} {profile.name}</span><a className="footer-cv" href="/Suthakaran_Shanoorzan_CV.pdf" download><Download size={14}/> Download CV</a><div className="footer-socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a></div></footer>
  </>;
}
function ArrowUpRightIcon(){ return <ArrowRight size={17}/> }

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
