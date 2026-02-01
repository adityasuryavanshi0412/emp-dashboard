import React, { createContext, useEffect, useState } from "react";
import { employees } from "./Data";
import { admin } from "./Data";

export const dataProvider = createContext();

const DataProvider = ({ children }) => {
  const [empData, setempData] = useState([]);
  const [adminData, setadminData] = useState([]);
  const [findEmp, setfindEmp] = useState([]);
  const [findAdmin, setfindAdmin] = useState([]);
  const [openEmp, setopenEmp] = useState(false);
  const [openAdmin, setopenAdmin] = useState(false);

  useEffect(() => {
    localStorage.clear();
    localStorage.setItem("Employee", JSON.stringify(employees));
    localStorage.setItem("Admin", JSON.stringify(admin));

    const empD = JSON.parse(localStorage.getItem("Employee"));
    const adminD = JSON.parse(localStorage.getItem("Admin"));
    setempData(empD);
    setadminData(adminD);
  }, []);

  //   console.log(empData);
  //   console.log(adminData);

  return (
    <>
      <dataProvider.Provider
        value={{
          openAdmin,
          setopenAdmin,
          openEmp,
          setopenEmp,
          empData,
          setempData,
          adminData,
          setadminData,
          findAdmin,
          setfindAdmin,
          findEmp,
          setfindEmp,
        }}
      >
        {children}
      </dataProvider.Provider>
    </>
  );
};

export default DataProvider;
