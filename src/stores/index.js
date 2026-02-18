import { reactive } from 'vue'

import * as api from '../services/api.js'

let messageNextId = 1
export const store = {
  debug: true,
  state: reactive({
    messages: [],
    modules: [],
    books: [],
    carrito: [],
  }),
  setMessageAction(newValue) {
    if (this.debug) console.log('setMessageAction triggered with ', newValue)
    this.state.messages.push({ id: messageNextId++ })
  },
  clearMessageAction(id) {
    if (this.debug) console.log('clearMessageAction triggered')
    this.state.messages = this.state.messages.filter(message => message.id !== id)
  },
  async fetchData() {
    try {
      const responseBooks = await api.getDBBooks();
      this.state.books = responseBooks.data;
      const respondeModules = await api.getDBModules();
      this.state.modules = respondeModules.data;
    } catch (err) {
      this.view.renderMessage("error", err); //cambiar 
    }
  },
  async addBook(book) {
    try {
      const response = await api.addDBItem(book)
      this.state.books.push(response.data)
    } catch (e) {
      throw(e)
    }
  },
  async editBook(book) {
    const posicion = this.state.books.findIndex(item => item.id === book.id)
    try {
      const response = await api.changeDBItem(book)
      this.state.books.splice(posicion, 1, response.data)
    } catch (e) {
      renderMessage("Error:" + e)
    }
  },
  async deleteBook(bookId) {
    if (confirm("Quieres borrar este libro?")) {
      const posicion = this.state.books.findIndex(item => item.id === bookId)
      try {
        await api.removeDBItem(bookId)
        this.state.books.splice(posicion, 1)
      } catch (e) {
        renderMessage("Error:" + e)
      }
    }
  }
}