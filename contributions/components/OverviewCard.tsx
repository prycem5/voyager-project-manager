"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Roboto_Slab } from "next/font/google";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

/*Overview.tsx, used in main pages to view multiple projects, information will be displayed in a card format.
Progress bar will be divicded by the percentage of tasks completed, in progress, and roadblocked.*/

interface OverviewProps {
  projectName: string;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  roadblockedTasks: number;
  id: string;
  status?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

export default function OverviewCard({
  projectName,
  totalTasks,
  completedTasks,
  inProgressTasks,
  roadblockedTasks,
  id,
  children,
  onClick
}: OverviewProps) {
  const router = useRouter();
  const percentage = (tasks: number): number => {
    if (totalTasks == 0) return 0;
    return (tasks / totalTasks) * 100;
  };


  return (

    <div
      className="w-[90vw] md:w-96 flex flex-col bg-white rounded-xl p-10 shadow-sm justify-center items-center hover:scale-105 hover:shadow-lg transition-transform duration-200 active:scale-105 transition-transform duration-200"
      onClick={onClick}
    >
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
            <div className="flex items-end justify-between w-full">
              <p className="text-black text-bold text-just">
                {totalTasks} Tasks <br />
              </p>
              <p className="text-black text-bold text-just">
                {completedTasks} Completed <br />
              </p>
            </div>
            <div className="flex items-end justify-between w-full">
              <p className="text-black text-bold text-just">
                {inProgressTasks} In Progress <br />
              </p>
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
