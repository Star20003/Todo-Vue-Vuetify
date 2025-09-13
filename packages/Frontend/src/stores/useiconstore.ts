import { defineStore } from 'pinia'
import { SuccessResponse} from '@core'
import { Server } from '../class/RequestHandler.ts';

export const useIconStore = defineStore('icon', {
  state: (): { icons: string[] } => ({
    icons: [] 
  }),

  actions: {

    async handleSendingIcons(newIcon: string) {
      const result = await Server.submitIconToServer(newIcon)
      console.log('Server response:', result)
      if (SuccessResponse.is(result)) {
        await this.handleloadingIcons()
      }
      return result
    },

    async handleloadingIcons() {
      const result = await Server.getIconsFromServer()
       console.log('Server response:', result)
        if (SuccessResponse.is(result)) {
          this.icons = result.data
      return this.icons
      }
    }
  }
})