import { defineStore } from 'pinia'
import { SuccessResponse, type Task } from '@core'
import { Server } from '../class/RequestHandler.ts';

const LOCAL_KEY = 'tasks'

export const useTaskStore = defineStore('task', {
  state: (): { tasks: Task[] } => ({
    tasks: [] 
  }),

  actions: {
    async handleSendingTasks(newTask: Task){
      const result = await Server.submitTaskToServer(newTask)
      console.log('results from server:', result)
      if (SuccessResponse.is(result)) {
        await this.handleloadingTasks()
      }
      return result
    },

    async handleloadingTasks(){
        const result = await Server.getTasksFromServer()
        if (SuccessResponse.is(result)) {
          this.tasks = result.data
          this.saveToLocal()
        } else {
          this.loadFromLocal()
        }
      return this.tasks
    },

    async fetchFilteredTasks(filter: string){
        const result = await Server.getFilteredTasksFromServer(filter)
        if (SuccessResponse.is(result)) {
          this.tasks = result.data as Task[]
          this.saveToLocal()
        } else {
          this.loadFromLocal()
        }
      return this.tasks
    },

    saveToLocal() {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(this.tasks))
    },

    loadFromLocal() {
      const cached = localStorage.getItem(LOCAL_KEY)
      if (cached) this.tasks = JSON.parse(cached)
    }
  },

  getters: {
    taskCount: (state) => state.tasks.length
  }
})