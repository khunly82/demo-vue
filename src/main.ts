import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { tooltip } from './directives/tooltip.ts'
import { focus } from './directives/focus.ts'
const app = createApp(App)

app.directive('tooltip', tooltip)
app.directive('focus', focus)

app.use(createPinia())
app.use(router)

app.mount('#app')
