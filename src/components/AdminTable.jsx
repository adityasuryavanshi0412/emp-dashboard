import React, { useContext } from "react";
import { dataProvider } from "./data/DataProvider";

const AdminTable = () => {
  const { empData } = useContext(dataProvider);
  return (
    <>
      <div className="text-sm md:text-xl">
        <div className="flex justify-center">
          <table className="border-2 text-center border-emerald-400">
            <thead>
              <tr className="bg-red-500">
                <th className="md:p-3">Employee Name</th>
                <th className="md:p-3">New Task</th>
                <th className="md:p-3">Active Task</th>
                <th className="md:p-3">Completed Task</th>
                <th className="md:p-3">Failed Task</th>
              </tr>
            </thead>
            <tbody>
              {empData.map((e, i) => {
                return (
                  <>
                    <tr key={i}>
                      <td>{e.firstName}</td>
                      <td>{e.taskCounts.newTask}</td>
                      <td>{e.taskCounts.active}</td>
                      <td>{e.taskCounts.completed}</td>
                      <td>{e.taskCounts.failed}</td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminTable;
