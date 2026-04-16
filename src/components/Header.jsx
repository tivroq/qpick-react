
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header__left">
        <h1 className="logo">QPICK</h1>
      </div>

      <div className="header__center">
        <select className="select">
          <option>Выбрать модель телефона</option>
          <option>iPhone</option>
          <option>Samsung</option>
        </select>
      </div>

      <div className="header__right">
        <div className="icon">
          ❤️ <span className="badge">2</span>
        </div>
        <div className="icon">
          🛒 <span className="badge">1</span>
        </div>
      </div>
    </header>
  );
};

