import React from "react";

import "./Header.scss";
import house from "../../assets/images/house.png";
import bazar from "../../assets/images/bazar.png";
import riom from "../../assets/images/riom2.png";
import sd12 from "../../assets/images/sd12.png";
import logo_mashina from "../../assets/images/logo_mashina.png";
import BurgerMenu from "../BurgerMenu/BurgerMenu";
import asds from "../../assets/images/asds.png";

export default function Header() {
  return (
    <div className="header">
      <div className="container1">
        <div className=" blocks_house_bazar ">
          <img className="img_12" src={house} alt="wqev" />
          <img className="img_12" src={bazar} alt="qwer" />
        </div>
        <div className="blocks2">
          <a href="">
            <img className="img_122" src={riom} alt="" />
          </a>
          <button className="button22">срочно</button>
          <a href="">
            <img src={sd12} alt="" />
          </a>

          <a href="">Вход/Регистрация </a>
          <button className="button33"> + Добавить объявление </button>
        </div>
      </div>

      <div className="search">
        <img src={logo_mashina} alt="" />
        <BurgerMenu text1="Легковые" />
        <BurgerMenu text1="Коммерческие" />
        <BurgerMenu text1="Спецтехника" />
        <BurgerMenu text1="мото" />
        <BurgerMenu text1="Автобизнес" />
        <BurgerMenu text1="Запчасти " />
        <BurgerMenu text1="Услуги" />
        <BurgerMenu text1="Куплю" />
        <BurgerMenu text1="Проверить авто" />
        <div className="search_block">Drive Бортжурнал</div>
        <BurgerMenu text1="Сервисы " />
      </div>
      <div className="header_Sell_Buy">
        <h3>Продать и купить авто в Кыргызстане</h3>

        <div className="header_Sell_Buy_p">
          <p>Помощь</p>
          <p>Рекламодателям</p>
          <div className="header_Sell_Buy_p_block">
            <img src={asds} alt="" />
            <p>Любой регион</p>
          </div>
        </div>
      </div>
    </div>
  );
}
