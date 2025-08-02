import { defineStore } from 'pinia'

export interface UserData {
  fullName: string
  email: string
  password: string
}

export const useUserStore = defineStore('user', {
  state: () => ({
    userDataList: [] as UserData[],
    currentUser: null as UserData | null,
  }),
  actions: {
    addUser(data: UserData) {
      this.userDataList.push(data)
      this.saveToStorage()
    },
    clearUsers() {
      this.userDataList = []
      this.saveToStorage()
    },
    checkUser(email: string, password: string) {
      return this.userDataList.find(
        user => user.email === email && user.password === password
      );
    },
    setCurrentUser(user: UserData) {
      this.currentUser = user;
      this.saveToStorage()
    },
    loadFromStorage() {
      const users = localStorage.getItem('userDataList');
      const current = localStorage.getItem('currentUser');
      if (users) this.userDataList = JSON.parse(users);
      if (current) this.currentUser = JSON.parse(current);
    },
    saveToStorage() {
      localStorage.setItem('userDataList', JSON.stringify(this.userDataList));
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    },
    logout() {
      this.currentUser = null;
      localStorage.removeItem('currentUser');
    }
  }
})
