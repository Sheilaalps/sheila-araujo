import { 
  SiJavascript, SiReact, SiNodedotjs, 
  SiGit,
  SiHtml5, SiVite, SiVercel,
  SiNextdotjs, SiPostgresql,
  SiSpringboot, SiMysql
} from 'react-icons/si';
import { DiCss3 } from 'react-icons/di';
import { FaJava } from 'react-icons/fa';
import './TechStack.css';

const skills = [
  { name: 'React', icon: <SiReact />, color: '#61DAFB' },
  { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff' },
  { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
  { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
  { name: 'HTML5', icon: <SiHtml5 />, color: '#E34F26' },
  { name: 'CSS3', icon: <DiCss3 />, color: '#1572B6' },
  { name: 'Vite', icon: <SiVite />, color: '#646CFF' },
  { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791' },
  { name: 'Git', icon: <SiGit />, color: '#F05032' },
  { name: 'Vercel', icon: <SiVercel />, color: '#ffffff' },
  { name: 'Spring Boot', icon: <SiSpringboot />, color: '#6DB33F' },
  { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
  { name: 'Java', icon: <FaJava />, color: '#ED8B00' },
];

const TechStack = () => {
  return (
    <section id="skills" className="tech-stack">
      <h2>Tecnologias que utilizo</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card" style={{ '--hover-color': skill.color }}>
            <div className="skill-icon">
              {skill.icon}
            </div>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;