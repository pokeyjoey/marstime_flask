import { createApp } from 'vue'
import '@fontsource-variable/newsreader'
import './styles.css'
import App from './App.vue'
import { createAppRouter } from './router.js'

createApp(App).use(createAppRouter()).mount('#app')
