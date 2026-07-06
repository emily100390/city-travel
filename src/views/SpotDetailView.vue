<script setup>
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { travelData, cities, typeMeta } from '@/data.js';

const route = useRoute();

const spotId = computed(() => route.params.id);
const currentCity = computed(() => route.params.city);

// 用 id 撈出對應的詳細資料
const spotInfo = computed(() => travelData.find(item => item.id === spotId.value));

const cityInfo = computed(() => cities.find(c => c.slug === currentCity.value));

// 同城市的其他景點推薦（排除自己，取前 3 筆）
const related = computed(() =>
  travelData
    .filter(s => s.city === currentCity.value && s.id !== spotId.value)
    .slice(0, 3)
);

const typeLabel = (t) => typeMeta[t]?.label ?? t;
const typeEmoji = (t) => typeMeta[t]?.emoji ?? '';
</script>

<template>
  <div class="detail" v-if="spotInfo">
    <RouterLink :to="`/cities/${currentCity}`" class="back-link">
      ← 回到{{ cityInfo?.name }}景點
    </RouterLink>

    <div class="hero">
      <img :src="spotInfo.image" :alt="spotInfo.name" class="hero-img" />
      <span class="hero-badge">{{ typeEmoji(spotInfo.type) }} {{ typeLabel(spotInfo.type) }}</span>
    </div>

    <div class="title-block">
      <span class="city-tag">{{ cityInfo?.name }} ｜ {{ cityInfo?.romaji }}</span>
      <h1 class="title">{{ spotInfo.name }}</h1>
    </div>

    <div class="desc-card">
      <span class="quote">「</span>
      <p>{{ spotInfo.description }}</p>
      <span class="quote close">」</span>
    </div>

    <div v-if="related.length" class="related">
      <h2 class="related-title">附近其他景點</h2>
      <div class="related-list">
        <RouterLink
          v-for="r in related"
          :key="r.id"
          :to="`/cities/${currentCity}/spots/${r.id}`"
          class="related-card"
        >
          <img :src="r.image" :alt="r.name" loading="lazy" />
          <div class="related-info">
            <span class="related-type">{{ typeLabel(r.type) }}</span>
            <span class="related-name">{{ r.name }}</span>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>

  <div v-else class="notfound">
    <p>找不到該景點資料。</p>
    <RouterLink to="/" class="back-link">回到首頁</RouterLink>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  text-decoration: none;
  color: var(--ink-soft);
  font-size: 0.82rem;
  margin-bottom: 1rem;
  transition: color 0.15s;
}
.back-link:hover { color: var(--accent); }

.hero {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 26px rgba(58, 53, 46, 0.12);
}

.hero-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  display: block;
  filter: saturate(0.88);
}

.hero-badge {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  background: rgba(252, 250, 244, 0.92);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 500;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  backdrop-filter: blur(2px);
}

.title-block {
  text-align: center;
  margin: 1.4rem 0 1.1rem;
}

.city-tag {
  font-family: "Shippori Mincho", serif;
  font-size: 0.74rem;
  letter-spacing: 0.25em;
  color: var(--sakura);
}

.title {
  margin: 0.4rem 0 0;
  font-size: 1.7rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: 0.08em;
}

.desc-card {
  position: relative;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 1.5rem 1.6rem;
  box-shadow: 0 6px 18px rgba(58, 53, 46, 0.05);
}

.desc-card p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.9;
  color: var(--ink);
  text-align: justify;
}

.quote {
  position: absolute;
  font-family: "Shippori Mincho", serif;
  font-size: 1.6rem;
  color: var(--sakura);
  opacity: 0.55;
  line-height: 1;
}
.quote { top: 0.6rem; left: 0.7rem; }
.quote.close { top: auto; left: auto; bottom: 0.4rem; right: 0.7rem; }

.related { margin-top: 2.2rem; }

.related-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 1rem;
  padding-left: 0.7rem;
  border-left: 3px solid var(--sakura);
  letter-spacing: 0.08em;
}

.related-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.7rem;
}
@media (max-width: 480px) {
  .related-list { grid-template-columns: repeat(2, 1fr); }
}

.related-card {
  text-decoration: none;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 11px;
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.related-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(58, 53, 46, 0.1);
}

.related-card img {
  width: 100%;
  height: 80px;
  object-fit: cover;
  display: block;
}

.related-info {
  padding: 0.5rem 0.6rem 0.65rem;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.related-type { font-size: 0.68rem; color: var(--accent); }

.related-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ink);
}

.notfound {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--ink-soft);
}
</style>
