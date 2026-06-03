'use client'
 
import { useState, useEffect } from 'react';
import { getDoc, doc, DocumentReference } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { user, project, task, entry } from '../database_classes';
import { getReferences } from '../database_methods';

export const getUserProjects = async (email: string): Promise<project[]> => {
    /*Returns a promise of a project object array.*/

    try {
        const projectKeys = await getReferences("users", email);
        const projects: project[] = [];

        for (const key of projectKeys ) {
           const snapshot = await getDoc(key as unknown as DocumentReference);
           
           if(snapshot.exists()) {
                const data = snapshot.data();
                const p = new project();
                p.id = snapshot.id;
                p.title = data.title;
                p.keys = data.keys || [];
                p.status = data.status || "Active";
                projects.push(p);
           }
        }

        return projects;
    } catch (error) {
        console.log("Project retrieval failed:", error);
        return [];
    }
}

export const getProjectTasks = async (projectID: string): Promise<task[]> => {
    /*Returns a promise of a task object array.*/

    try {
        const taskKeys = await getReferences("projects", projectID);
        const tasks: task[] = [];

        for (const key of taskKeys ) {
           const snapshot = await getDoc(key as unknown as DocumentReference);
           
           if(snapshot.exists()) {
                const data = snapshot.data();
                const t = new task();
                t.id = snapshot.id;
                t.title = data.title;
                t.keys = data.keys || [];
                t.description = data.description || "No description provided.";
                t.status = data.status || "In Progress";
                tasks.push(t);
           }
        }

        return tasks;
    } catch (error) {
        console.log("Task retrieval failed:", error);
        return [];
    }
}


export const getTaskEntries = async (taskID: string): Promise<entry[]> => {
    /*Returns a promise of a task object array.*/

    try {
        const entryKeys = await getReferences("tasks", taskID);
        const entries: entry[] = [];

        for (const key of entryKeys ) {
           const snapshot = await getDoc(key as unknown as DocumentReference);
           
           if(snapshot.exists()) {
                const data = snapshot.data();
                const e = new entry();
                e.id = snapshot.id;
                e.description = data.description || "No description provided.";
                e.date = data.date;
                e.hours = data.hours || "In Progress";
                entries.push(e);
           }
        }

        return entries;
    } catch (error) {
        console.log("Entry retrieval failed:", error);
        return [];
    }
}