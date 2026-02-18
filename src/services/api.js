import axios from 'axios'

const SERVER = 'http://localhost:3000'

async function getDBBooks() {
    return axios.get(`${SERVER}/books`)
}

async function getDBModules() {
    return axios.get(`${SERVER}/modules`)
}

async function getDBItem(bookId) {
    return axios.get(SERVER + '/books/' + bookId);
}

async function getDBItemById(itemId) {
    return axios.get(`${SERVER}/todos/${itemId}`)
}

async function addDBItem(newItem) {
    return axios.post(`${SERVER}/books`, newItem)
}

async function removeDBItem(itemId) {
    return axios.delete(`${SERVER}/books/${itemId}`)
}

async function changeDBItem(item) {
    return axios.put(`${SERVER}/books/${item.id}`, item)
}

async function changeDBItemDone(item) {
    return item.done = !item.done
}


export {
    getDBBooks,
    getDBModules,
    addDBItem,
    getDBItem,
    changeDBItem,
    removeDBItem
}