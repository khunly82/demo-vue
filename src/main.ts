import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import './style.css'
import { ProductService, productSymbol } from './services/productService.ts'

const app = createApp(App)

app.provide(productSymbol, new ProductService())

app.use(createPinia())
app.use(router)

app.mount('#app')
