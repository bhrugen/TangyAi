import { createRouter, createWebHistory } from 'vue-router'
import MenuView from './views/MenuView.vue'
import AdminView from './views/AdminView.vue'
import ContactView from './views/ContactView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'menu', component: MenuView },
    { path: '/admin', name: 'admin', component: AdminView },
    { path: '/contact', name: 'contact', component: ContactView },
  ],
})
