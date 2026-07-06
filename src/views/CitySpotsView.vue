<script setup>
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { travelData, cities, typeMeta } from '@/data.js';

const route = useRoute();

// 1. 從網址取得目前是哪個城市 (例如: taipei)
const currentCity = computed(() => route.params.city);

// 2. 從網址取得過濾類型 (例如: food，若沒傳就是 undefined)
const currentType = computed(() => route.query.type);

// 取得城市的完整資料（名稱、封面、介紹）
const cityInfo = computed(() => cities.find(c => c.slug === currentCity.value));

// 3. 核心邏輯：根據「城市」與「Query 參數」篩選出對應的景點列表
const filteredSpots = computed(() => {
  return travelData.filter(spot => {
    const matchCity = spot.city === currentCity.value;
    const matchType = !currentType.value || spot.type === currentType.value;
    return matchCity && matchType;
  });
});

// 篩選頁籤設定
const tabs = [
  { key: undefined, label: '全部' },
  { key: 'food', label: '美食' },
  { key: 'spots', label: '景點' },
  { key: 'culture', label: '文化' },
];

const typeLabel = (t) => typeMeta[t]?.label ?? t;
const typeEmoji = (t) => typeMeta[t]?.emoji ?? '';
</script>

<template>
  <div class="spots">
    <RouterLink to="/" class="back-link">← 回到城市列表</RouterLink>

    <div v-if="cityInfo" class="city-hero">
      <img :src="cityInfo.cover" :alt="cityInfo.name" class="hero-img" />
      <div class="hero-overlay">
        <span class="hero-romaji">{{ cityInfo.romaji }}</span>
        <h1 class="hero-name">{{ cityInfo.name }}</h1>
        <p class="hero-tagline">{{ cityInfo.tagline }}</p>
      </div>
    </div>

    <div class="filter-tabs">
      <RouterLink
        v-for="tab in tabs"
        :key="tab.label"
        :to="tab.key ? `/cities/${currentCity}?type=${tab.key}` : `/cities/${currentCity}`"
        class="tab"
        :class="{ active: currentType === tab.key }"
      >
        {{ tab.label }}
      </RouterLink>
    </div>

    <div class="spot-list">
      <p v-if="filteredSpots.length === 0" class="empty">この分類には、まだ何もありません。</p>

      <RouterLink
        v-for="spot in filteredSpots"
        :key="spot.id"
        :to="`/cities/${currentCity}/spots/${spot.id}`"
        class="spot-card"
      >
        <div class="thumb">
          <img :src="spot.image" :alt="spot.name" loading="lazy" />
        </div>
        <div class="spot-info">
          <span class="badge">{{ typeEmoji(spot.type) }} {{ typeLabel(spot.type) }}</span>
          <h3 class="spot-name">{{ spot.name }}</h3>
          <p class="spot-desc">{{ spot.description }}</p>
        </div>
        <span class="arrow">→</span>
      </RouterLink>
    </div>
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

.city-hero {
  position: relative;
  height: 180px;
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 1.4rem;
  box-shadow: 0 8px 22px rgba(58, 53, 46, 0.08);
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.85) brightness(0.92);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.1rem 1.3rem;
  background: linear-gradient(to top, rgba(40, 35, 30, 0.65), transparent 70%);
  color: #fff;
}

.hero-romaji {
  font-family: "Shippori Mincho", serif;
  letter-spacing: 0.4em;
  font-size: 0.72rem;
  opacity: 0.9;
}

.hero-name {
  margin: 0.15rem 0 0.1rem;
  font-size: 1.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.hero-tagline { margin: 0; font-size: 0.82rem; opacity: 0.9; }

.filter-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.3rem;
  flex-wrap: wrap;
}

.tab {
  padding: 0.35rem 1rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  text-decoration: none;
  color: var(--ink-soft);
  background: var(--card);
  font-size: 0.85rem;
  transition: all 0.15s ease;
}

.tab:hover { border-color: var(--indigo); color: var(--indigo); }

.tab.active {
  background: var(--indigo);
  color: #fff;
  border-color: var(--indigo);
}

.spot-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.empty {
  text-align: center;
  color: var(--ink-soft);
  font-family: "Shippori Mincho", serif;
  padding: 2rem 0;
}

.spot-card {
  display: flex;
  align-items: center;
  gap: 0.95rem;
  text-decoration: none;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0.7rem;
  box-shadow: 0 4px 14px rgba(58, 53, 46, 0.05);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.spot-card:hover {
  transform: translateX(4px);
  box-shadow: 0 8px 20px rgba(58, 53, 46, 0.1);
}

.thumb {
  width: 92px;
  height: 92px;
  flex-shrink: 0;
  border-radius: 9px;
  overflow: hidden;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.9);
}

.spot-info { flex: 1; min-width: 0; }

.badge {
  display: inline-block;
  font-size: 0.72rem;
  color: var(--accent);
  background: rgba(181, 100, 79, 0.08);
  border-radius: 999px;
  padding: 0.05rem 0.55rem;
  margin-bottom: 0.25rem;
}

.spot-name {
  margin: 0 0 0.2rem;
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: 0.04em;
}

.spot-desc {
  margin: 0;
  font-size: 0.8rem;
  color: var(--ink-soft);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.arrow {
  color: var(--ink-soft);
  font-size: 1.1rem;
  flex-shrink: 0;
  padding-right: 0.3rem;
}
</style>
