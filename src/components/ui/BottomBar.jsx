import React from "react";
import { FaVk, FaInstagram, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { IoGlobeOutline } from "react-icons/io5";

const BottomBar = () => {
  return (
    <div className="bottom">
   
      <div className="bottom-logo">QPICK</div>

  
      <div className="bottom-links">
        <p>Избранное</p>
        <p>Корзина</p>
        <p>Контакты</p>
      </div>

     
      <div className="bottom-service">
        <p className="service-title">Условия сервиса</p>

        <div className="bottom-lang">
          <IoGlobeOutline />
          <span>Kaz</span>
          <span className="active">Рус</span>
          <span>Eng</span>
        </div>
      </div>

     
      <div className="bottom-social">
        <FaVk />
        <FaInstagram />
        <FaTelegram />
        <FaWhatsapp />
      </div>
    </div>
  );
};

export default BottomBar;