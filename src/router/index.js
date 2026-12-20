import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/ans/:id',
        name: 'answer',
        component: () => import(/* webpackChunkName: "about" */ '../views/AnsView.vue')
    },
    {
        path: '/faq',
        name: 'faq',
        component: () => import(/* webpackChunkName: "about" */ '../views/FaqView.vue')
    },
    {
        path: '/four',
        name: 'four',
        component: () => import(/* webpackChunkName: "about" */ '../views/FourStages.vue')
    },
    {
        path: '/senior',
        name: 'senior',
        component: () => import(/* webpackChunkName: "about" */ '../views/SeniorView.vue')
    },
    {
        path: '/outer',
        name: 'outer',
        component: () => import(/* webpackChunkName: "about" */ '../views/OuterView.vue')
    },
    {
        path: '/feedback',
        name: 'feedback',
        component: () => import(/* webpackChunkName: "about" */ '../views/FeedbackView.vue')
    },
    {
        path: '/github',
        name: 'github',
        component: () => import(/* webpackChunkName: "about" */ '../views/GithubView.vue')
    },
    {
        path: '/embed/ai',
        name: 'aiembed',
        component: () => import(/* webpackChunkName: "aiembed" */ '../views/AIEmbedView.vue')
    }
];
const router = createRouter({
    history: createWebHistory(),
    routes
});
export default router;
//# sourceMappingURL=index.js.map