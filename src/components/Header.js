import React from 'react';

const Header = () => {
  const scrollToFooter = () => {
    const footer = document.getElementById('footer');
    footer.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>Магазин</h1>
        </div>
        <button onClick={scrollToFooter} className="scroll-btn">
          <span>Вниз</span>
          <span className="arrow">↓</span>
        </button>
      </div>
    </header>
  );
};

export default Header;