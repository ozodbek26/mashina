import React, { useState } from "react";
import "./NewCars.scss";



export default function NewCars( {cars, text1 , text2 } ) {

  const [startIndex, setStartIndex] = useState(0);

  const next = () => {
    if (startIndex + 5 < cars.length) setStartIndex(startIndex + 1);
  };

  const prev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const displayedCars = cars.slice(startIndex, startIndex + 5);

  return (
    <div className="NewCars">
      <div className="NewCars_block1">
        <h3 className="NewCars_block1_2" >{text1}</h3>
        <div className="NewCars_block1_1">{text2}</div>
      </div>

    

      <div className="NewCars_cars">
  <button onClick={prev}>{"<"}</button>

  {displayedCars.map((car) => (
    <div key={car.id} className="NewCars_car">
      <img src={car.img} alt={`car ${car.id}`} />
      <p>{car.cum} сом</p>
    </div>
  ))}

  <button onClick={next}>{">"}</button>
</div>

    </div>
  );
}
