import { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [rotation, setRotation] = useState(0);

  const projects = [
    { title: "GCEU", tech: "Plataforma de Gestão", link: "https://gceuimwrj.vercel.app/" },
    { title: "Coffee Coema", tech: "E-commerce Experience", link: "https://coffee-coema.vercel.app/" },
    { title: "Biblioteca", tech: "Sistema de Gerenciamento", link: "https://library-nu-drab.vercel.app/" }
  ];

  const rotate = (direction) => {
    // 120 graus porque temos 3 projetos (360 / 3 = 120)
    setRotation(prev => direction === 'next' ? prev - 120 : prev + 120);
  };

  return (
    <section id="projects" className="projects">
      <h2>Projetos Selecionados</h2>
      
      <div className="carousel-viewport">
        <div className="carousel-container" style={{ transform: `translateZ(-350px) rotateY(${rotation}deg)` }}>
          {projects.map((p, i) => (
            <div 
              key={i} 
              className="carousel-item" 
              style={{ transform: `rotateY(${i * 120}deg) translateZ(350px)` }}
            >
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-card">
                <div className="browser-header">
                  <div className="dot red"></div>
                  <div className="dot yellow"></div>
                  <div className="dot green"></div>
                </div>
                <div className="project-preview">
                  <iframe src={p.link} title={p.title} scrolling="no" loading="lazy"></iframe>
                </div>
                <div className="project-info">
                  <h3>{p.title}</h3>
                  <span>{p.tech}</span>
                </div>
              </a>
            </div>
          ))}
        </div>

        <div className="carousel-nav">
          <button onClick={() => rotate('prev')} className="nav-btn">←</button>
          <button onClick={() => rotate('next')} className="nav-btn">→</button>
        </div>
      </div>
    </section>
  );
};
export default Projects;