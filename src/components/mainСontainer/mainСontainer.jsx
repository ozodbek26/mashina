import React from "react";
import "./mainСontainer.scss";
import img1 from "../../assets/images/re1.png";
import img2 from "../../assets/images/re2.png";
import img3 from "../../assets/images/re3.png";
import NewCars from "../NewCars/NewCars";
import car1 from "../../assets/images/car1.png";
import car2 from "../../assets/images/car2.png";
import car3 from "../../assets/images/car3.png";
import car4 from "../../assets/images/car4.png";
import car5 from "../../assets/images/car5.png";
import car6 from "../../assets/images/car6.png";
import car7 from "../../assets/images/car7.png";
import car8 from "../../assets/images/car8.png";
import car9 from "../../assets/images/car9.png";
import car10 from "../../assets/images/car10.png";
import NewCars2 from "../NewCars2/NewCars2";
import brand1 from "../../assets/images/brands1.png";
import brand2 from "../../assets/images/brand2.png";
import PassengerCars from "../PassengerCars/PassengerCars";

export default function mainСontainer() {
  const cars = [
    { id: 1, cum: "3 546 990", img: car1 },
    { id: 2, cum: "4 120 000", img: car2 },
    { id: 3, cum: "5 300 500", img: car3 },
    { id: 4, cum: "2 999 999", img: car4 },
    { id: 5, cum: "6 450 750", img: car5 },
    { id: 6, cum: "3 875 000", img: car6 },
    { id: 7, cum: "4 200 000", img: car7 },
    { id: 8, cum: "5 100 000", img: car8 },
    { id: 9, cum: "3 750 500", img: car9 },
    { id: 10, cum: "4 900 000", img: car10 },
  ];

  const brands = [
    { id: 1, img: brand1, text1: "Toyota", text2: "85 объявлений" },
    { id: 2, img: brand2, text1: "Honda", text2: "45 объявлений" },
    { id: 3, img: brand1, text1: "Nissan", text2: "60 объявлений" },
    { id: 4, img: brand2, text1: "Mazda", text2: "30 объявлений" },
    { id: 5, img: brand1, text1: "Kia", text2: "50 объявлений" },
    { id: 6, img: brand2, text1: "Hyundai", text2: "70 объявлений" },
    { id: 7, img: brand1, text1: "Mitsubishi", text2: "40 объявлений" },
    { id: 8, img: brand2, text1: "Suzuki", text2: "25 объявлений" },
    { id: 9, img: brand2, text1: "Subaru", text2: "35 объявлений" },
    { id: 10, img: brand1, text1: "Lexus", text2: "20 объявлений" },
  ];

  const PassengerCars23 = [
    { id: 1, img: brand1, text1: "Toyota", text2: "85 объявлений" },
    { id: 2, img: brand2, text1: "Honda", text2: "45 объявлений" },
    { id: 3, img: brand1, text1: "Nissan", text2: "60 объявлений" },
    { id: 4, img: brand2, text1: "Mazda", text2: "30 объявлений" },
    { id: 5, img: brand1, text1: "Kia", text2: "50 объявлений" },
    { id: 6, img: brand2, text1: "Hyundai", text2: "70 объявлений" },
    { id: 7, img: brand1, text1: "Mitsubishi", text2: "40 объявлений" },
    { id: 8, img: brand2, text1: "Suzuki", text2: "25 объявлений" },
    { id: 9, img: brand1, text1: "Subaru", text2: "35 объявлений" },
    { id: 10, img: brand2, text1: "Lexus", text2: "20 объявлений" },
    { id: 11, img: brand1, text1: "Infiniti", text2: "15 объявлений" },
    { id: 12, img: brand2, text1: "Chevrolet", text2: "55 объявлений" },
    { id: 13, img: brand1, text1: "Ford", text2: "65 объявлений" },
    { id: 14, img: brand2, text1: "Volkswagen", text2: "48 объявлений" },
    { id: 15, img: brand1, text1: "Audi", text2: "38 объявлений" },
    { id: 16, img: brand2, text1: "BMW", text2: "42 объявления" },
    { id: 17, img: brand1, text1: "Mercedes", text2: "50 объявлений" },
  ];

  const CommercialCars = [
    { id: 1, img: brand1, text1: "Isuzu", text2: "25 объявлений" },
    { id: 2, img: brand2, text1: "Mercedes-Benz", text2: "18 объявлений" },
    { id: 3, img: brand1, text1: "MAN", text2: "12 объявлений" },
    { id: 4, img: brand1, text1: "Volkswagen", text2: "20 объявлений" },
    { id: 5, img: brand1, text1: "Ford", text2: "15 объявлений" },
    { id: 6, img: brand2, text1: "Hyundai", text2: "10 объявлений" },
    { id: 7, img: brand1, text1: "Fuso", text2: "8 объявлений" },
    { id: 8, img: brand1, text1: "Hino", text2: "5 объявлений" },
    { id: 9, img: brand1, text1: "Volvo", text2: "7 объявлений" },
    { id: 10, img: brand2, text1: "Scania", text2: "4 объявления" },
  ];




   const SpecialEquipment = [
  { id: 1, img: brand1, text1: "Caterpillar", text2: "12 объявлений" },
  { id: 2, img: brand2, text1: "Komatsu", text2: "8 объявлений" },
  { id: 3, img: brand1, text1: "JCB", text2: "15 объявлений" },
  { id: 4, img: brand1, text1: "Volvo CE", text2: "6 объявлений" },
  { id: 5, img: brand1, text1: "Hitachi", text2: "10 объявлений" },
];

// Запчасти
 const AutoParts = [
  { id: 1, img: brand1, text1: "Двигатели", text2: "20 объявлений" },
  { id: 2, img: brand2, text1: "Трансмиссия", text2: "15 объявлений" },
  { id: 3, img: brand1, text1: "Тормоза", text2: "18 объявлений" },
  { id: 4, img: brand1, text1: "Подвеска", text2: "12 объявлений" },
  { id: 5, img: brand1, text1: "Электрика", text2: "22 объявления" },
];
  return (
    <div className="mainСontainer">
      <div className="block1">
        <img className="block1_img" src={img3} alt="" />
        <NewCars
          cars={cars}
          text1="Новые авто из салонов"
          text2="Смотреть все"
        />
        <NewCars2 brands={brands} />
        <PassengerCars
          PassengerCars23={PassengerCars23}
          text1="Легковые авто"
        />
        <PassengerCars
          PassengerCars23={CommercialCars}
          text1="Коммерческие авто"
        />
          <PassengerCars
          PassengerCars23={AutoParts}
          text1="Запчасти и аксессуары"
        />
          <PassengerCars
          PassengerCars23={SpecialEquipment}
          text1="Спецтехника"
        />
      </div>
      <div className="block2">
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img1} alt="" />
      
      </div>
    </div>
  );
}
