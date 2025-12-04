import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

const Root = () => {
  return (
    <div className="flex flex-col overflow-hidden ">
        
      <div className="bg-white w-full  flex justify-center shadow fixed top-0 z-50">
        <Navbar />
      </div>

      <div className="min-h-[80vh] mt-20 w-11/12  mx-auto ">
        <Outlet />
      </div>

      <div className="w-full   flex justify-center shadow ">
        <Footer />
      </div>
    </div>
  );
};

export default Root;
