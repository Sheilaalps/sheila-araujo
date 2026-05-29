// Corrigindo o caminho do CSS caso o arquivo esteja na raiz do src
import '../../Hero.css';
import ProfilePicture from './ProfilePicture';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="subtitle">Front-end & Back-end Developer</span>
          <h1>Criando soluções <span>digitais</span> de alto impacto.</h1>
          <p>Desenvolvedora focada em arquiteturas robustas e interfaces que encantam o usuário.</p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">Ver Projetos</a>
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