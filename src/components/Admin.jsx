import React, { useContext, useState } from "react";
import AdminTable from "./AdminTable";
import Navbar from "./Navbar";
import { dataProvider } from "./data/DataProvider";

const Admin = () => {
  const [fTask, setfTask] = useState("");
  const [fDate, setfDate] = useState("");
  const [fAssign, setfAssign] = useState("");
  const [fDesc, setfDesc] = useState("");
  const [fCategory, setfCategory] = useState("");

  const { empData } = useContext(dataProvider);
  const SubmitHandle = (e) => {
    e.preventDefault();
    const formData = {
      active: false,
      newTask: true,
      completed: false,
      failed: false,
      taskTitle: fTask,
      taskDescription: fDesc,
      taskDate: fDate,
      category: fCategory,
    };

    const assignEmp = empData.find(
      (e) => e.firstName.toLowerCase() == fAssign.toLowerCase(),
    );
    if (assignEmp) {
      assignEmp.tasks.push(formData);
      assignEmp.taskCounts.newTask += 1;
    } else {
      alert("please check employee name");
      return false;
    }

    setfTask("");
    setfDate("");
    setfAssign("");
    setfDesc("");
    setfCategory("");
  };
  return (
    <>
      <Navbar name={"Admin"} />
      <div className="w-screen p-3 min-h-[calc(100vh-100px)] bg-gray-800 text-white">
        <div className="flex justify-center">
          <form
            onSubmit={SubmitHandle}
            className="p-10 xl:w-2/3 flex flex-col md:flex-row md:gap-5"
          >
            <div className="md:w-1/2 flex flex-col gap-3">
              <label>
                Task Title
                <input
                  value={fTask}
                  onChange={(e) => {
                    setfTask(e.target.value);
                  }}
                  required
                  className="mt-2 w-full px-4 py-2 rounded-md border-2 border-emerald-400 placeholder:text-white hover:scale-95 transition-all"
                  type="text"
                  placeholder="Make a UI design"
                />
              </label>

              <label>
                Date
                <input
                  value={fDate}
                  onChange={(e) => setfDate(e.target.value)}
                  className="w-full mt-2 px-4 py-2 rounded-md border-2 border-emerald-400 placeholder:text-white hover:scale-95 transition-all"
                  type="date"
                  placeholder="Date"
                />
              </label>

              <label>
                Assign To
                <input
                  value={fAssign}
                  onChange={(e) => setfAssign(e.target.value)}
                  required
                  className="w-full mt-2 px-4 py-2 rounded-md border-2 border-emerald-400 placeholder:text-white hover:scale-95 transition-all"
                  type="text"
                  placeholder="Employee name"
                />
              </label>

              <label>
                Category
                <input
                  value={fCategory}
                  onChange={(e) => setfCategory(e.target.value)}
                  required
                  className="w-full mt-2 px-4 py-2 rounded-md border-2 border-emerald-400 placeholder:text-white hover:scale-95 transition-all"
                  type="text"
                  placeholder="Design, Dev etc"
                />
              </label>
            </div>
            <div className="md:w-1/2 flex justify-between flex-col gap-3">
              <label>
                Description
                <textarea
                  value={fDesc}
                  onChange={(e) => setfDesc(e.target.value)}
                  required
                  placeholder="message"
                  className="w-full mt-2 px-4 py-2 rounded-md border-2 border-emerald-400 placeholder:text-white hover:scale-95 transition-all"
                  rows={4}
                ></textarea>
              </label>

              <button className="w-full mt-2 px-4 py-2 rounded-md bg-emerald-400 active:scale-95 transition-all active:text-gray-900">
                Create Task
              </button>
            </div>
          </form>
        </div>
        <AdminTable />
      </div>
    </>
  );
};

export default Admin;
