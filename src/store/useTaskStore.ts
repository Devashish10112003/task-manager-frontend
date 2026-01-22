import { create } from 'zustand'
import type { Task } from '../types/tasks'

interface TaskStore {
  tasks: Task[]
  fetchTasks: () => Promise<void>
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],

  fetchTasks: async () => {
    const res = await fetch('http://localhost:8080/api/v1/tasks')
    const json = await res.json()
    console.log("hello");
    set({ tasks: json.data })
  },
}))
