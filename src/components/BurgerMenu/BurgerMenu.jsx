import React, { useState } from "react";
import "./BurgerMenu.scss";

export default function BurgerMenu({ text1 }) {
  const [isOpen, setIsOpen] = useState(false);

  function toggleMenu() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="burger_menu_container">
      <div className="burger_icon" onClick={toggleMenu}>
        <p className="burger_icon2">{text1}</p>
      </div>

      <div className={`burger_menu ${isOpen ? "open" : ""}`}>
        <a href="#">Мотоциклы</a>
        <a href="#">Запчасти</a>
        <a href="#">Контакты</a>
        <a href="#">Контакты</a>
      </div>
    </div>
  );
}
