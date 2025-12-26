// src/components/NotFound.js
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1 className="error-title">Страница не найдена</h1>
        <p className="error-message">
          Тут ничо нет
        </p>
        <div className="error-actions">
          <Link to="/" className="home-button">
            Вернуться на главную
          </Link>
          <button 
            onClick={() => window.history.back()} 
            className="back-button"
          >
            Назад
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;