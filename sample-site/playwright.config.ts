import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:5180', channel: process.env.BROWSER_CHANNEL },
  projects: [
    { name:'desktop', use:{ viewport:{width:1280,height:860} } },
    { name:'mobile', use:{ viewport:{width:390,height:844}, hasTouch:true } }
  ],
  webServer: {
    command: 'vite --host 127.0.0.1 --port 5180 --strictPort',
    url: 'http://127.0.0.1:5180',
    reuseExistingServer: true
  }
})
