import React from "react";

import "./PassengerCars.scss";

export default function PassengerCars({ PassengerCars23 , text1 }) {
  return (
    <div className="PassengerCars">
      <div className="PassengerCars23_header">
        <h1>{text1}</h1>
        <div className="PassengerCars23_header_buttons">
          <p className="p1" >Новые авто из салонов</p>
          <p className="p1">Смотреть все</p>
        </div>
      </div>
      <div className="PassengerCars23">
        {PassengerCars23.map((e) => (
          <div key={e.id}>
            <img className="img23" src={e.img} alt="" />
            <p>{e.text1}</p>
            <p>{e.text2}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
