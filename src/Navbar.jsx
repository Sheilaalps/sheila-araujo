import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Sheila Araujo Dev<span>FullStack</span></div>
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">Sobre</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projetos</a></li>
        <li><a href="#contact">Contato</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;