import { defineStore } from 'pinia'

export interface Task {
  title: string
  time: string
  date: string
}

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [] as Task[]
  }),

  actions: {
    addTask(newTask: Task) {
      this.tasks.push(newTask)
    }
  },

  getters: {
    taskCount: (state) => state.tasks.length
  }
})
