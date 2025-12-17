import React from "react";

import llll from "../../assets/images/llll.png";
import "./Footer.scss";

export default function Footer() {
  return (
    <div className="footer">
      {/* <div className="footer_title">
        <div>
          <img src="" alt="" />
          <img src="" alt="" />
        </div>
        <div>
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
        </div>
      </div> */}

      <div className="footer_content">
        <div className="footer_left">
          <div className="footer_links">
            <a href="О проекте">О проекте</a>
            <a href="">Обратная связь</a>
            <a href="">Пользовательское соглашение</a>
            <a href="">Политика конфиденциальности</a>
            <a href="">Помощь</a>
            <a href="">Реклама на Mashina.kg</a>
            <a href="">Новые авто</a>
            <a href="">Отчёт по VIN коду</a>
            <a href="">Отчёт по госномеру</a>
            <a href="">Статистика цен</a>
            <a href="">Калькулятор таможенной пошлины</a>
            <a href="">Калькулятор ОСАГО</a>
          </div>

          <p className="footer_text">
            Машина – это онлайн авторынок Бишкека и Кыргызстана нового
            поколения. Мы помогаем обменять, продать и купить авто в
            Кыргызстане. Теперь продажа, обмен и покупка машин легко
            осуществляется через мобильное приложение №1 в Кыргызстане.
          </p>

          <p className="footer_copy">© 2013–2025 ОcОО «ESPIRU»</p>
        </div>

        <div className="footer_right">
          <img className="footer_qr" src={llll} alt="" />
          <p className="footer_qr_text">
            Наведите камеру и скачайте бесплатное приложение Mashina.kg
          </p>
        </div>
      </div>
    </div>
  );
}
