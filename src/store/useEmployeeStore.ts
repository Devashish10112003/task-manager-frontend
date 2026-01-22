// src/store/useEmployeeStore.ts
import { create } from 'zustand'
import type {Employee}  from "../types/employee";

interface EmployeeStore {
  employees: Record<number, Employee>
  fetchEmployees: () => Promise<void>
}

export const useEmployeeStore = create<EmployeeStore>((set) => ({
  employees: {},

  fetchEmployees: async () => {
    console.log("reached here");
    const res = await fetch('http://localhost:8080/api/v1/employee')
    const json = await res.json()
    set({ employees: json.data })
    console.log("reached here");
  },
}))
