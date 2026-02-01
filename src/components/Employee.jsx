import React, { useContext } from "react";
import Navbar from "./Navbar";
import { dataProvider } from "./data/DataProvider";

const Employee = () => {
  const { findEmp } = useContext(dataProvider);
  // console.log(findEmp);

  return (
    <>
      <Navbar name={findEmp[0].firstName} />
      <div className="text-white bg-gray-800 w-screen min-h-[calc(100vh-100px)] p-3">
        {findEmp.map((e, i) => {
          return (
            <div key={i}>
              <div className="p-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
                <div className="rounded-xl px-4 py-2 bg-blue-400">
                  <h1 className="text-3xl md:text-4xl font-medium">
                    {e.taskCounts.newTask}
                  </h1>
                  <p className="text-xl">New Task</p>
                </div>

                <div className="rounded-xl px-4 py-2 bg-green-400">
                  <h1 className="text-3xl md:text-4xl font-medium">
                    {e.taskCounts.completed}
                  </h1>
                  <p className="text-xl">Complete Task</p>
                </div>

                <div className="rounded-xl px-4 py-2 bg-yellow-400">
                  <h1 className="text-3xl md:text-4xl font-medium">
                    {e.taskCounts.active}
                  </h1>
                  <p className="text-xl">Active Task</p>
                </div>

                <div className="rounded-xl px-4 py-2 bg-red-400">
                  <h1 className="text-3xl md:text-4xl font-medium">
                    {e.taskCounts.failed}
                  </h1>
                  <p className="text-xl">Fail Task</p>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-medium">Assigned Tasks</h1>
                <div className="p-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
                  {e.tasks.map((e, idx) => {
                    return (
                      <div
                        key={idx}
                        className="space-y-3 rounded-xl px-4 py-2 bg-amber-800"
                      >
                        <div className="flex justify-between">
                          <button className="bg-red-500 px-2 py-1 rounded-md hover:scale-95">
                            {e.category}
                          </button>
                          <p>{e.taskDate}</p>
                        </div>

                        <div>
                          <h1 className="text-xl font-medium">{e.taskTitle}</h1>
                          <p>{e.taskDescription}</p>
                        </div>

                        <div className="space-x-2">
                          {e.newTask && (
                            <button className="uppercase bg-red-500 px-2 py-1 rounded-md hover:scale-95">
                              NewTask
                            </button>
                          )}

                          {e.completed && (
                            <button className="uppercase bg-red-500 px-2 py-1 rounded-md hover:scale-95">
                              Completed
                            </button>
                          )}

                          {e.active && (
                            <button className="uppercase bg-red-500 px-2 py-1 rounded-md hover:scale-95">
                              Active
                            </button>
                          )}

                          {e.failed && (
                            <button className="uppercase bg-red-500 px-2 py-1 rounded-md hover:scale-95">
                              Failed
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Employee;
