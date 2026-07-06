<script setup>
import { RouterLink } from 'vue-router';
import { cities, travelData } from '@/data.js';

// 計算每個城市的景點數量
const countOf = (slug) => travelData.filter(s => s.city === slug).length;
</script>

<template>
  <div class="cities">
    <div class="intro">
      <p class="intro-jp">ようこそ</p>
      <h1 class="intro-title">挑一座城市，<br>開始一段漫步。</h1>
      <p class="intro-desc">收錄台灣三座城市的美食、景點與文化，<br>以悠閒的步調，慢慢走、慢慢看。</p>
    </div>

    <div class="city-grid">
      <RouterLink
        v-for="city in cities"
        :key="city.slug"
        :to="`/cities/${city.slug}`"
        class="city-card"
      >
        <div class="cover">
          <img :src="city.cover" :alt="city.name" loading="lazy" />
          <span class="romaji">{{ city.romaji }}</span>
        </div>
        <div class="info">
          <div class="name-row">
            <h2 class="name">{{ city.name }}</h2>
            <span class="count">{{ countOf(city.slug) }} 個景點</span>
          </div>
          <p class="tagline">{{ city.tagline }}</p>
          <span class="enter">進入漫步 →</span>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.intro {
  text-align: center;
  margin-bottom: 2.25rem;
}

.intro-jp {
  font-family: "Shippori Mincho", serif;
  color: var(--sakura);
  letter-spacing: 0.5em;
  font-size: 0.8rem;
  margin: 0 0 0.6rem;
  padding-left: 0.5em;
}

.intro-title {
  margin: 0 0 0.9rem;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.6;
}

.intro-desc {
  margin: 0;
  color: var(--ink-soft);
  font-size: 0.9rem;
}

.city-grid {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.city-card {
  display: block;
  text-decoration: none;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 22px rgba(58, 53, 46, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.city-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(58, 53, 46, 0.12);
}

.cover {
  position: relative;
  height: 170px;
  overflow: hidden;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.85) contrast(0.97);
  transition: transform 0.4s ease;
}

.city-card:hover .cover img { transform: scale(1.05); }

.romaji {
  position: absolute;
  left: 1rem;
  bottom: 0.75rem;
  color: #fff;
  font-family: "Shippori Mincho", serif;
  letter-spacing: 0.35em;
  font-size: 0.85rem;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
}

.info { padding: 1rem 1.2rem 1.2rem; }

.name-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.name {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: 0.1em;
}

.count {
  font-size: 0.75rem;
  color: var(--ink-soft);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.1rem 0.6rem;
}

.tagline {
  margin: 0.4rem 0 0.9rem;
  color: var(--ink-soft);
  font-size: 0.88rem;
}

.enter {
  font-size: 0.82rem;
  color: var(--accent);
  font-weight: 500;
  letter-spacing: 0.05em;
}
</style>
