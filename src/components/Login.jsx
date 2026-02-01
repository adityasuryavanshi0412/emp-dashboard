import React, { useContext, useState } from "react";
import { dataProvider } from "./data/DataProvider";

const Login = () => {
  const {
    adminData,
    empData,
    setfindEmp,
    setfindAdmin,
    setopenEmp,
    setopenAdmin,
  } = useContext(dataProvider);
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const SubmitHandle = (e) => {
    e.preventDefault();

    const emp = empData.find((e) => e.email == email && e.password == password);
    if (emp) {
      setfindEmp([emp]);
      setopenEmp(true);
    }

    const ad = adminData.find(
      (e) => e.email == email && e.password == password,
    );
    if (ad) {
      setfindAdmin([ad]);
      setopenAdmin(true);
    }

    if (!emp && !ad) {
      alert("please enter correct email and password");
    }

    setemail("");
    setpassword("");
  };

  return (
    <div className="h-screen w-screen text-white flex justify-center items-center bg-gray-800">
      <form
        onSubmit={SubmitHandle}
        className="flex flex-col items-center gap-5 w-[80%] md:w-1/2 xl:w-1/3 p-5 bg-gray-900 border-2 border-emerald-400 rounded-2xl"
      >
        <h1 className="hover:scale-105 transition-all text-2xl md:text-3xl font-medium">
          Login
        </h1>
        <input
          required
          value={email}
          onChange={(e) => setemail(e.target.value)}
          className="w-full px-4 py-2 rounded-md border-2 border-emerald-400 placeholder:text-white hover:scale-95 transition-all"
          type="email"
          placeholder="Email"
        />
        <input
          required
          value={password}
          onChange={(e) => {
            setpassword(e.target.value);
          }}
          className="w-full px-4 py-2 rounded-md border-2 border-emerald-400 placeholder:text-white hover:scale-95 transition-all"
          type="password"
          placeholder="Password"
        />
        <button
          className="w-full px-4 py-2 rounded-md bg-emerald-400 hover:scale-95 transition-all active:text-gray-900"
          type="submit"
        >
          Log in
        </button>
      </form>
    </div>
  );
};

export default Login;
