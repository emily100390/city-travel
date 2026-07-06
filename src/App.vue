<script setup>
import { RouterView, RouterLink } from 'vue-router';
</script>

<template>
  <div class="app-wrapper">
    <header class="main-header">
      <RouterLink to="/" class="brand">
        <span class="brand-jp">漫步</span>
        <span class="brand-main">城市旅遊導覽</span>
        <span class="brand-sub">CITY&nbsp;STROLL&nbsp;·&nbsp;TAIWAN</span>
      </RouterLink>
    </header>

    <main class="main-content">
      <RouterView v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>

    <footer class="main-footer">
      <span>めぐる、台湾。</span>
      <small>以 Vue Router 打造的日系風格旅遊導覽</small>
    </footer>
  </div>
</template>

<style>
/* 全域基底樣式（非 scoped，套用整個 App） */
:root {
  --paper: #F5F0E6;
  --card: #FCFAF4;
  --ink: #3A352E;
  --ink-soft: #7A7166;
  --line: #E2D9C8;
  --indigo: #4A6670;
  --sakura: #C98B9B;
  --accent: #B5644F;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background-color: var(--paper);
  background-image:
    radial-gradient(circle at 20% 10%, rgba(201, 139, 155, 0.06), transparent 40%),
    radial-gradient(circle at 85% 90%, rgba(74, 102, 112, 0.07), transparent 45%);
  color: var(--ink);
  font-family: "Zen Maru Gothic", "Noto Serif TC", "Microsoft JhengHei", sans-serif;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

a { color: inherit; }

h1, h2, h3, .mincho {
  font-family: "Shippori Mincho", "Noto Serif TC", serif;
  letter-spacing: 0.04em;
}

/* 頁面切換淡入淡出 */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.fade-enter-from { opacity: 0; transform: translateY(8px); }
.fade-leave-to { opacity: 0; transform: translateY(-8px); }
</style>

<style scoped>
.app-wrapper {
  max-width: 720px;
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-header {
  padding: 2rem 1.25rem 1.5rem;
  text-align: center;
}

.brand {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  gap: 0.15rem;
}

.brand-jp {
  font-family: "Shippori Mincho", serif;
  font-size: 0.85rem;
  letter-spacing: 0.7em;
  color: var(--sakura);
  padding-left: 0.7em;
  border-bottom: 1px solid var(--line);
  padding-bottom: 0.4rem;
  margin-bottom: 0.3rem;
}

.brand-main {
  font-family: "Shippori Mincho", "Noto Serif TC", serif;
  font-size: 1.7rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: 0.12em;
}

.brand-sub {
  font-size: 0.62rem;
  letter-spacing: 0.45em;
  color: var(--ink-soft);
  margin-top: 0.15rem;
}

.main-content {
  flex: 1;
  padding: 0 1.25rem;
}

.main-footer {
  text-align: center;
  padding: 2.5rem 1rem 2rem;
  color: var(--ink-soft);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.main-footer span {
  font-family: "Shippori Mincho", serif;
  letter-spacing: 0.3em;
  font-size: 0.9rem;
}

.main-footer small { font-size: 0.72rem; opacity: 0.8; }
</style>
