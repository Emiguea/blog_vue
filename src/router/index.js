import { createRouter, createWebHistory } from 'vue-router'
import Profile from '../views/Profile.vue'
import BlogList from '../views/BlogList.vue'
import BlogEdit from '../views/BlogEdit.vue'

const routes = [
  {
    path: '/',
    redirect: '/blogs'
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile
  },
  {
    path: '/blogs',
    name: 'BlogList',
    component: BlogList
  },
  {
    path: '/blogs/new',
    name: 'BlogNew',
    component: BlogEdit
  },
  {
    path: '/blogs/:id/edit',
    name: 'BlogEdit',
    component: BlogEdit
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
