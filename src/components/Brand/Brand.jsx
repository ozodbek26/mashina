import React from "react";
import "./Brand.scss";

export default function Brand() {
  return (
    <div className="brand-search">
      <div className="search-row">
        <div className="select-group">
          <select defaultValue="любая">
            <option value="любая">Марка: любая</option>
          </select>
        </div>

        <div className="select-group">
          <select defaultValue="любая">
            <option value="любая">Марка: любая</option>
          </select>
        </div>

        <div className="select-group">
          <select defaultValue="">
            <option value="" disabled hidden>
              год от
            </option>
            
          </select>
        </div>

        <div className="price-group">
          <input type="text" placeholder="  Цена от, $" />
        </div>

        <div className="price-group">
          <input type="text" placeholder=" до, $" />
        </div>

        <button className="search-btn">
          <span className="search-icon">Q</span>
          Найти
        </button>
      </div>
    </div>
  );
}
