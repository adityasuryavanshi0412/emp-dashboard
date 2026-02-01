import React, { useContext } from "react";
import { dataProvider } from "./data/DataProvider";

const Navbar = ({ name }) => {
  const { setopenAdmin, setopenEmp } = useContext(dataProvider);

  const HandlePage = () => {
    setopenAdmin(false);
    setopenEmp(false);
  };

  return (
    <div className="flex justify-between items-center p-3 text-white h-[100px]  bg-gray-800">
      <div>
        <h1 className="text-lg font-medium hover:scale-105 transition-all">
          Hello
        </h1>
        <h1 className="text-2xl md:text-3xl font-medium hover:scale-105 transition-all">
          {name} <span>✋</span>
        </h1>
      </div>
      <div>
        <button
          onClick={HandlePage}
          className="bg-red-500 rounded-lg px-4 py-2 hover:scale-95 active:text-gray-900"
        >
          Log in
        </button>
      </div>
    </div>
  );
};

export default Navbar;
