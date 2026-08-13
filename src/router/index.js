import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import StudyView from '../views/StudyView.vue'
import WordListView from '../views/WordListView.vue'
import AddWordView from '../views/AddWordView.vue'
import StatsView from '../views/StatsView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/study', name: 'study', component: StudyView },
    { path: '/words', name: 'words', component: WordListView },
    { path: '/words/add', name: 'words-add', component: AddWordView },
    { path: '/stats', name: 'stats', component: StatsView },
  ],
})

export default router
