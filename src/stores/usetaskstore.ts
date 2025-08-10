import { defineStore } from 'pinia'
import type { Task } from '../types/Types'
import { submitTaskToServer } from '../functions/SubmitTaskToServer'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [
      {
        type: 'SingleDay',
        title: 'نوبت دکتر',
        dateOnly: new Date('2025-08-04'),
        done: false
      },
      {
        type: 'FixedTime',
        title: 'رفتن به باشگاه',
        dateTime: new Date('2025-08-05T17:00:00'),
        done: true
      },
      {
        type: 'TimeRanged',
        title: 'کار روی پروژه',
        startsAt: new Date('2025-08-06T10:00:00'),
        endsAt: new Date('2025-08-07T18:00:00'),
        done: false
      }
    ] as Task[]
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
