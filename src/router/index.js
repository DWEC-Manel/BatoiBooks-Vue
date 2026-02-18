import { createRouter, createWebHistory } from 'vue-router'
import BookForm from '../components/BookForm.vue';
import BooksList from '../components/BooksList.vue';
import AppAbout from '../components/AppAbout.vue';
import BookCart from '../components/AppAbout.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: BooksList,
    },
    {
      path: '/add-book',
      name: 'add-book',
      component: BookForm,
    },
    {
      path: '/edit-book/:bookId',
      name: 'edit-book',
      component: BookForm,
      props:true
    },
    {
      path: '/cart-books',
      name: 'cart-books',
      component: BookCart,    
    },
    {
      path: '/about',
      name: 'about',
      component: AppAbout,
    }   
  ],
})

export default router
