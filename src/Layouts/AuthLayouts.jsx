import React from "react";
import Logo from "../components/logo";
import { Outlet } from "react-router";
import authImage from "../assets/authImage.png";



const AuthLayouts = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <Logo></Logo>
      <div className="flex items-center border">
        <div className="flex-1">
          <Outlet className=""></Outlet>
        </div>
        <div className="flex-1">
          <img src={authImage} alt="" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayouts;
