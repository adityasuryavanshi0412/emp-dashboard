import { useContext } from "react";
import "./App.css";
import Admin from "./components/Admin";
import Employee from "./components/Employee";
import Login from "./components/Login";
import { dataProvider } from "./components/data/DataProvider";

function App() {
  const { openAdmin, openEmp } = useContext(dataProvider);

  return (
    <>
      <div>{openAdmin ? <Admin /> : openEmp ? <Employee /> : <Login />}</div>
    </>
  );
}

export default App;
