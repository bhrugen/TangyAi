<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Moon, Sun } from '@lucide/vue'

type Theme = 'light' | 'dark'

const theme = ref<Theme>('light')

function applyTheme(nextTheme: Theme) {
  theme.value = nextTheme
  document.documentElement.dataset.theme = nextTheme
  localStorage.setItem('tangy-theme', nextTheme)
}

function toggleTheme() {
  applyTheme(theme.value === 'light' ? 'dark' : 'light')
}

onMounted(() => {
  const savedTheme = localStorage.getItem('tangy-theme') as Theme | null
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : systemTheme)
})
</script>

<template>
  <button
    class="theme-toggle"
    type="button"
    :aria-label="`Use ${theme === 'light' ? 'dark' : 'light'} theme`"
    :title="`Use ${theme === 'light' ? 'dark' : 'light'} theme`"
    @click="toggleTheme"
  >
    <Moon v-if="theme === 'light'" :size="18" />
    <Sun v-else :size="18" />
  </button>
  <RouterView />
</template>
