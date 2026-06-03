"use client";

import Head from "next/head";
import { useEffect, useState } from "react";
import { Roboto_Slab } from "next/font/google";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import OverviewCard from "@/app/components/OverviewCard";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

interface Project {
  id: string;
  name: string;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  roadblockedTasks: number;
  dueDate: string
  lastAccessed: string;

}

export default function manager() {
  const getTotalDueTasks = (): number => {
    /*placeholder, implementation will require pulling total projects attatched to a manager
    account and then returning the count for tasks whose due date is less than seven days from the current date.*/
    return 0;
  };

  const getActiveProjects = (): number => {
    /*placeholder, implementation will require pulling total projects attatched to a manager
    account and returning it to the frontend. For now returns 0.*/

    return projects.length;
  };

  const getTotalInProgressTasks = (): number => {
    /*placeholder, implementation will require pulling the total in progress tasks for each project attatched
    to a manager account and returning it to the frontend. For now returns 0.*/
    let totalIPTasks = 0;
    for (let i = 0; i < projects.length; i+=1) {
      totalIPTasks += projects[i].inProgressTasks;
    }

    return totalIPTasks;
  };

  const getTotalRoadblockedTasks = (): number => {
    /*placeholder, implementation will require pulling the total in roadblocked tasks for each project attatched
    to a manager account and returning it to the frontend. For now returns 0.*/
    let totalRBTasks = 0;
    for (let i = 0; i < projects.length; i+=1) {
      totalRBTasks += projects[i].roadblockedTasks;
    }

    return totalRBTasks;
  };

  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    async function fetchProjects() {
        try {
            const mockData: Project[] = [
                {
                    id: "1",
                    name: "Website Redesign",
                    totalTasks: 20,
                    completedTasks: 11,
                    inProgressTasks: 5,
                    roadblockedTasks: 1,
                    dueDate: "Jun 30, 2025",
                    lastAccessed: "2025-04-20",
                },
                {
                    id: "2",
                    name: "Mobile App v2",
                    totalTasks: 16,
                    completedTasks: 6,
                    inProgressTasks: 6,
                    roadblockedTasks: 4,
                    dueDate: "Aug 15, 2025",
                    lastAccessed: "2025-04-18",
                },
                 {
                    id: "3",
                    name: "Backend Refactoring",
                    totalTasks: 5,
                    completedTasks: 1,
                    inProgressTasks: 3,
                    roadblockedTasks: 1,
                    dueDate: "Jun 30, 2025",
                    lastAccessed: "2025-04-20",
                },
            ];
            setProjects(mockData);
        } catch (e) {
            console.log(e);
        }
    }

    fetchProjects();
}, []);

  const router = useRouter();

  return (
    <>
      <Head>
        <title>Manager Home</title>
        <meta
          name="description"
          content="View your projects and deadlines with ease."
        />
      </Head>

      {/*Eventually, call to backend will have to be made to grab exact account information*/}
      <Navbar username="Test Manager" accountType="Manager"></Navbar>
      <main
        className={`flex flex-col min-h-screen w-full bg-zinc-100 pt-10  ${robotoSlab.className}`}
      >
        <div className="w-full pl-5 pb-5">
          <p className="text-xl text-black text-left">OVERVIEW</p>
          <p className="text-m text-gray-500 text-left">
            A snapshot of your recent projects...
          </p>
        </div>

        {/*Overview cards giving a quick snapshot of all project information at the time of login. Will refresh on reload*/}
        <div className="flex flex-col w-full pl-5 pr-5 border-b border-zinc-200 pb-5 md:flex-row md:gap-4">
          <div className=" w-full flex flex-col bg-white rounded-tl-sm rounded-tr-sm p-10 border-b border-zinc-200 md:rounded-md">
            <p className="text-l font-semibold text-black text-center">
              Active Projects:
            </p>
            <br />
            <p className="text-xl text-black text-center">
              {getActiveProjects()}
            </p>
          </div>

          <div className="w-full flex flex-col bg-white shadow-l-sm shadow-r-sm p-10 border-b border-zinc-200 md:rounded-md">
            <p className="text-l font-semibold text-black text-center">
              Tasks In Progress:
            </p>
            <br />
            <p className="text-xl text-black text-center">
              {getTotalInProgressTasks()}
            </p>

            <p className="text-sm text-gray-400 text-center">
              {getTotalDueTasks()} due this week
            </p>
          </div>

          <div className="w-full flex flex-col bg-white p-10 text-center rounded-br-sm rounded-bl-sm md:rounded-md md:border-b border-zinc-200">
            <p className="text-l font-semibold text-black">Roadblocked:</p>
            <br />
            <p className="text-xl text-black text-center">
              {getTotalRoadblockedTasks()}
            </p>

            <p className="text-sm text-gray-400 text-center">
              tasks need attention
            </p>
          </div>
        </div>

        <div className="flex w-full pl-5 pr-5 pt-10 justify-between">
          <p className="text-xl text-black text-left">RECENTLY VISITED</p>
          <p className="text-m text-blue-400 text-left hover:text-blue-500 hover:underline" onClick={() =>router.push("/dashboardPage")}>
            View all →
          </p>
        </div>

        <div className="flex flex-col pl-5 pr-5 gap-5 md:flex-row w-full">
          {projects.slice(0,4).map((project) => (
            <OverviewCard
            key={project.id}
            projectName={project.name}
            totalTasks={project.totalTasks}
            completedTasks={project.completedTasks}
            inProgressTasks={project.inProgressTasks}
            roadblockedTasks={project.roadblockedTasks}
            dueDate={project.dueDate}
            />
          ))}
        </div>
      </main>
    </>
  );
}
