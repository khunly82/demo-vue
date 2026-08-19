import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { MyService } from './services/my-service.ts'

const app = createApp(App)

app.provide('key', new MyService())

app.use(createPinia())
app.use(router)

app.mount('#app')
