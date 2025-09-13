import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios'
import type { ServerResponse, Task } from '@core'

const prefix = '/api'

const ApiEndpoints = {
    // Tasks
    submitTask: `${prefix}/submit`,
    loadTask: `${prefix}/list`,
    filterTask: `${prefix}/filteredlist`,

    // Icons
    submitIcon: `${prefix}/iconsubmit`,
    loadIcons: `${prefix}/iconslist`
}

export class Server {
    private static async handleRequest<A>(axiosConfig: AxiosRequestConfig): Promise<ServerResponse<A>> {
        try {
            const response: AxiosResponse<A> = await axios.request(axiosConfig)
            return {
                _tag: 'Success',
                data: response.data
            }
        } catch (error: any) {
            return {
                _tag: 'Failed',
                message: error.response?.data?.message || 'Request Failed',
                error: error.message
            }
        }
    }


    static async submitTaskToServer(task: Task) {
        return this.handleRequest<Task>({
            url: ApiEndpoints.submitTask,
            method: 'POST',
            data: task
        })
    }

    static async getTasksFromServer() {
        return this.handleRequest<Task[]>({
            url: ApiEndpoints.loadTask,
            method: 'GET'
        })
    }

    static async getFilteredTasksFromServer(filter: string) {
        return this.handleRequest<Task[]>({
            url: ApiEndpoints.filterTask,
            method: 'GET',
            params: { filter }
        })
    }

    static async submitIconToServer(icon: string) {
        return this.handleRequest<string>({
            url: ApiEndpoints.submitIcon,
            method: 'POST',
            data: { icon }
        })
    }

    static async getIconsFromServer() {
        return this.handleRequest<string[]>({
            url: ApiEndpoints.loadIcons,
            method: 'GET'
        })
    }
}
