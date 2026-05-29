import './Hero.css';
import ProfilePicture from './ProfilePicture';
import { FiArrowRight, FiMail } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="subtitle">Front-end & Back-end Developer</span>
          <h1>Criando soluções <span>digitais</span> de alto impacto.</h1>
          <p>Desenvolvedora focada em arquiteturas robustas e interfaces que encantam o usuário.</p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">
              Ver Projetos <FiArrowRight />
            </a>
            <a href="#contact" className="btn-secondary">
              Contato <FiMail />
            </a>
          </div>
        </div>

        <ProfilePicture 
          imageUrl="/profilelp.PNG"
          altText="Desenvolvedora Full Stack" 
        />
      </div>
    </section>
  );
};

export default Hero;