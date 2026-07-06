import { createRouter, createWebHashHistory } from 'vue-router'
import CitiesView from '@/views/CitiesView.vue';       // 城市列表頁 (/)
import CitySpotsView from '@/views/CitySpotsView.vue'; // 城市景點頁 (/cities/:city)
import SpotDetailView from '@/views/SpotDetailView.vue'; // 景點詳細頁 (/cities/:city/spots/:id)

const router = createRouter({
  // 使用 hash 模式：路由放在網址的 # 之後，
  // 部署在子資料夾（/portfolios-web/city-travel/）時最穩，深層頁重新整理也不會 404
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: CitiesView },
    { path: '/cities/:city', component: CitySpotsView },
    { path: '/cities/:city/spots/:id', component: SpotDetailView }
  ]
})

export default router
