import React, { useState } from "react";
import "./NewCars2.scss";

export default function NewCars2({ brands, text1, text2 }) {
  const [startIndex, setStartIndex] = useState(0);

  const next = () => {
    if (startIndex + 5 < brands.length) setStartIndex(startIndex + 1);
  };

  const prev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const displayedBrands = brands.slice(startIndex, startIndex + 5);

  return (
    <div className="NewCars">
      <div className="NewCars_block1">
        <h3 className="NewCars_block1_2">Новые авто из салонов</h3>
        <div className="NewCars_block1_1">Смотреть все</div>
        <p className="NewCars_block1_1">Заказать обратный звонок</p>
        <p className="NewCars_block1_1">Создать бизнес аккаунт</p>
      </div>

      <div className="NewCars_cars">
        <button onClick={prev}>{"<"}</button>

        {displayedBrands.map((brand) => (
          <div key={brand.id} className="NewCars_car">
            <div className="NewCars_car_img">
              <img src={brand.img} alt={brand.text1} />
            </div>
            <div className="NewCars_car_text">
              <p>{brand.text2}</p>
            </div>
          </div>
        ))}

        <button onClick={next}>{">"}</button>
      </div>
    </div>
  );
}
