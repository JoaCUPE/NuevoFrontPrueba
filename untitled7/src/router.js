import { createRouter, createWebHistory } from "vue-router";
import Home from "./shared/presentation/views/home.vue";
import PageNotFound from "./shared/presentation/views/page-not-found.vue";
import LoginPage from '@/app/presentation/pages/LoginPage.vue'
import RegisterPage from '@/app/presentation/pages/RegisterPage.vue'
import HomePage from '@/app/presentation/pages/HomePage.vue'
import FavoriteRoutes from "@/publishing/presentation/views/profile/components/favorite-routes.vue";
import AccountSettings from "@/publishing/presentation/views/profile/components/account-settings.vue";
import TravelHistory from "@/publishing/presentation/views/profile/components/travel-history.vue";

// ✅ CORRECCIÓN: Importar los DOS componentes diferentes
import NotificationsList from "@/publishing/presentation/views/notifications/notifications.vue";  // Para navbar
import NotificationsSettings from "@/publishing/presentation/views/profile/components/notifications.vue";  // Para perfil

import BusStops from "@/publishing/presentation/views/bus-stops/bus-stops.vue";
import Profile from "@/publishing/presentation/views/profile/profile.vue";
import RouteForm from "@/searchroute/presentation/views/route-form.vue";


const routes = [
  // Público
  { path: '/', redirect: '/login', meta: { public: true } },
  { path: '/login', name: 'login', component: LoginPage, meta: { public: true } },
  { path: '/register', name: 'register', component: RegisterPage, meta: { public: true }},

  // Página principal (después del login y "Buscar Ruta")
  { path: '/home', name: 'home', component: HomePage, meta: { requiresAuth: true } },
  { path: '/search-route', name: 'search-route', component: HomePage, meta: { requiresAuth: true } }, // Mismo componente

  // Otras secciones
  // ✅ CORRECCIÓN: Usar NotificationsList para el navbar
  { path: '/notifications', name: 'notifications', component: NotificationsList, meta: { requiresAuth: true } },
  { path: '/bus-stops', name: 'bus-stops', component: BusStops, meta: { requiresAuth: true } },
  { path: '/profile', name: 'profile', component: Profile, meta: { requiresAuth: true } },
  { path: '/profile/favorite-routes', name: 'profile-favorite-routes', component: FavoriteRoutes, meta: { requiresAuth: true } },
  { path: '/profile/account-settings', name: 'profile-account-settings', component: AccountSettings, meta: { requiresAuth: true } },
  { path: '/profile/travel-history', name: 'profile-travel-history', component: TravelHistory, meta: { requiresAuth: true } },

  // ✅ CORRECCIÓN: Usar NotificationsSettings para la configuración del perfil
  { path: '/profile/notifications', name: 'profile-notifications', component: NotificationsSettings, meta: { requiresAuth: true } },

  // 404
  { path: '/:pathMatch(.*)*', name: 'page-not-found', component: PageNotFound, meta: { public: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router