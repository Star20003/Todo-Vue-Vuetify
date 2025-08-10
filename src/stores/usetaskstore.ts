import { defineStore } from 'pinia'
import type { Task } from '../types/Types'
import { submitTaskToServer } from '../functions/SubmitTaskToServer'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [] as Task[]
  }),

  actions: {
    addTask(newTask: Task) {
      this.tasks.push(newTask)
    },
    async handleSendingTasks() {
      const result = await Promise.all(this.tasks.map(submitTaskToServer))
      console.log('results from server:', result)
      return result
    }
  },

  getters: {
    taskCount: (state) => state.tasks.length
  }
})
