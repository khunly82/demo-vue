import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { LoadingService, loadingSymbol } from './services/loading-service.ts'

const app = createApp(App)

app.provide(loadingSymbol, new LoadingService())
app.use(createPinia())
app.use(router)

app.mount('#app')
