"use client";

import Head from "next/head";
import { useEffect, useState } from "react";
import { Roboto_Slab } from "next/font/google";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import OverviewCard from "@/app/components/OverviewCard";
import { useRequireAuth } from "@/app/hooks/useRequireAuth";
import { getUserProjects, getProjectTasks } from "@/app/hooks/dbQueries";
import { project, task } from "@/app/database_classes";
import { seedTestProject } from "@/app/hooks/sendTestProject";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

export default function manager() {
  const {user, loading} = useRequireAuth();
  const [projects, setProjects] = useState<project[]>([]);
  const [taskArray, setTaskArray] = useState<task[][]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!user?.email) {return;}
    getUserProjects(user.email).then(async (result) => {
      setProjects(result);

      let temp: task[][] = [];
      let i = 0
      for (const project of result) {
        temp[i] = await getProjectTasks(project.id);
        i+=1;
      }
      setTaskArray(temp);
    });
  }, [user?.email])

  if (loading) return null;

  const getActiveProjects = (): number => {

    let count = 0;
    for (const project of projects) {
        if (project.status === "Active") {count += 1;}
    }
    return count;
  };

  const getTotalInProgressTasks = (): number => {
     let totalIPTasks = 0;

     for (const taskList of taskArray) {
        for (const task of taskList) {
          if (task.status === "In Progress") {totalIPTasks+=1;}
  }
}
    return totalIPTasks;
  };


  const getTaskStatus = (projectID: string, status: string) => {
    const index = projects.findIndex((p) => p.id === projectID);
    if (index == -1) {return 0;}

    if (status === "Total") {return taskArray[index]?.length;}
    
    return taskArray[index]?.filter((t) => t.status === status).length
  };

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
      <Navbar username={user ? user.name : "Test User"} pfpIndex={user ? user.pfpIndex : 1} accountType={user ? user.isManager : false}></Navbar>
      <main
        className={`flex flex-col min-h-screen w-full bg-zinc-100 pt-10  ${robotoSlab.className}`}
      >
        <div className="w-full pl-5 pb-5">
          <p className="text-xl text-black text-left">OVERVIEW</p>
          <p className="text-m text-gray-500 text-left">
            A snapshot of your assigned projects...
          </p>
        </div>

        {/*Overview cards giving a quick snapshot of all project information at the time of login. Will refresh on reload*/}
        <div className="flex flex-col w-full pl-5 pr-5 border-b border-zinc-200 pb-5 md:flex-row md:gap-4">
          <div className=" w-full flex flex-col bg-white rounded-tl-sm rounded-tr-sm p-10 border-b border-zinc-200 md:rounded-md">
            <p className="text-l font-semibold text-black text-center">
              Active Projects:
            </p>
            <p className="text-xl text-black text-center">
              {getActiveProjects()}
            </p>
          </div>

          <div className="w-full flex flex-col bg-white shadow-l-sm shadow-r-sm p-10 border-b border-zinc-200 md:rounded-md">
            <p className="text-l font-semibold text-black text-center">
              Tasks In Progress:
            </p>
            <p className="text-xl text-black text-center">
              {getTotalInProgressTasks()}
            </p>
          </div>
          {/**<button onClick={() => seedTestProject(user?.email ?? "")}>
            Seed Test Project
            </button>**/}
        </div>

        <div className="flex w-full pl-5 pr-5 pt-10 justify-between pb-5">
          <p className="text-xl text-black text-left">YOUR PROJECTS</p>
        </div>

        <div className="flex flex-col pl-5 pr-5 gap-5 md:flex-row w-full">
          {projects.length > 0 && projects.slice(0,4).map((project) => (
            <OverviewCard
            key={project.id}
            projectName={project.title}
            id={project.id}
            totalTasks={getTaskStatus(project.id, "Total")}
            completedTasks={getTaskStatus(project.id, "Completed")}
            inProgressTasks={getTaskStatus(project.id, "In Progress")}
            roadblockedTasks={getTaskStatus(project.id, "Roadblocked")}
            onClick={() => router.push(`/projectOverview/${project.id}`)}>

            <div className="w-full text-semibold border-t-1 border-zinc-500 shadow-t-m p-2">
             <p className="text-lg text-black">TASKS</p>
             {projects.length > 0 && taskArray.length > 0 && projects.map((project, i) => (
            <div key={project.id}>

            {taskArray[i]?.map((task) => (
            <p key={task.id} className="text-black p-1">{task.title}</p>
            ))}
            </div>
            ))}
            </div>

            </OverviewCard>
          ))}
        </div>
      </main>
    </>
  );
}
