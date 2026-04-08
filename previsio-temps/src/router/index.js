import {createRouter, createWebHistory} from 'vue-router'
import Ciutats from '@/views/Ciutats.vue'
import Ciutat from '@/views/Ciutat.vue'

const routes = [
    {
        path: '/',
        name: 'Ciutats',
        component: Ciutats
    },
    {
        path: '/ciutat/:codi',
        name: 'Ciutat',
        component: Ciutat,
        props: true
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})  

export default router