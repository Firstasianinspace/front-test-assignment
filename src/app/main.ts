import { injectSpeedInsights } from '@vercel/speed-insights'
import { createApp } from 'vue'
import App from './App.vue'
import '@/shared/styles/reset.scss'
import '@/shared/styles/globals.scss'

injectSpeedInsights()

createApp(App).mount('#app')
