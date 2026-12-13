import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',timeout:120000,workers:1,expect:{timeout:15000},use:{baseURL:'http://127.0.0.1:5173',channel:'chrome',headless:true,launchOptions:{args:['--enable-webgl','--ignore-gpu-blocklist']}}});

