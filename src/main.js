import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Assure-toi que ton fichier index.js est bien dans src/router
import './assets/cinema.css'
import { createPinia } from 'pinia'
const app = createApp(App)

app.use(router)
app.use(createPinia())
app.mount('#app')