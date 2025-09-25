import './assets/base.css'


import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import "./assets/base.css"
import "./assets/main.css"

const app = createApp(App)

// Registering plugins must be performed before mounting the instance
// The use method allows us to register a method
// Registering a plugin is as simple as passing an object to the use function
app.use(createPinia())
app.use(router)

app.mount('#app')
