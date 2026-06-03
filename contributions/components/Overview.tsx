"use client";

import React from "react";
import { Roboto_Slab } from "next/font/google";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

/*Overview.tsx, can be used within the project overview as well as task overview web pages.
Given project details (name, total tasks, task statuses), information will be displayed in a card format.
Progress bar will be divicded by the percentage of tasks completed, in progress, and roadblocked.*/

interface OverviewProps {
  projectName: string;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  roadblockedTasks: number;
  dueDate?: string;
  children?: React.ReactNode;
}

export default function Overview({
  projectName,
  totalTasks,
  completedTasks,
  inProgressTasks,
  roadblockedTasks,
  children,
}: OverviewProps) {
  const percentage = (tasks: number): number => {
    if (totalTasks == 0) return 0;
    return (tasks / totalTasks) * 100;
  };

  return (
    <div className="w-full flex flex-col bg-white rounded-xl p-10 justify-center items-center">
      <div>
        <h2 className="text-2xl font-bold text-black text-center pb-5">
          {projectName}
        </h2>
      </div>

      <div className="flex w-full rounded-full overflow-hidden h-4 bg-gray-100 border-2 border-black">
        <div
          className="bg-green-600 h-4 text-center text-white"
          style={{ width: `${percentage(completedTasks)}%` }}
        ></div>
        <div
          className="bg-yellow-500 h-4 text-center text-white"
          style={{ width: `${percentage(inProgressTasks)}%` }}
        ></div>
        <div
          className="bg-red-600 h-4 text-center text-white"
          style={{ width: `${percentage(roadblockedTasks)}%` }}
        ></div>
      </div>

      {/*Defaults to project overview, with children, can be modified to fit task overview*/}

      <div className="flex w-full flex-col text-sm mt-2 items-center">
        {children ? (
          children
        ) : (
          <>
            <div className="flex flex-col justify-between">
              <p className="text-black text-bold text-just">
                {totalTasks} Tasks <br />
              </p>
              <p className="text-black text-bold text-just">
                {completedTasks} Completed <br />
              </p>
              <p className="text-black text-bold text-just">
                {inProgressTasks} In Progress <br />
              </p>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-black text-bold text-just">
                {roadblockedTasks} Roadblocked
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
