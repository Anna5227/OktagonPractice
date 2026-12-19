<template>
  <section class="planner-section">
    <div class="container">
      <h2 class="planner-title">Начните планировать поездку</h2>

      <div class="planner-tabs">
        <button
          v-for="tab in tabs"
          :key="tab"
          class="planner-tab"
          :class="{ active: activeTab === tab }"
          @click="activeTab = tab"
        >
          {{ tab }}
        </button>
      </div>

      <div class="planner-columns">
        <ul v-for="(group, idx) in currentLinks" :key="idx" class="planner-list">
          <li v-for="link in group" :key="link">
            <a href="#">{{ link }}</a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { plannerLinks } from '../data/mockData'

const tabs = ['Регион', 'Страна', 'Аэропорт', 'Город']
const activeTab = ref('Регион')

const currentLinks = computed(() => {
  const items = plannerLinks[activeTab.value] || []
  return [items.slice(0, 1), items.slice(1, 2), items.slice(2, 3)]
})
</script>

<style scoped>
.planner-section {
  padding: 20px 0 36px;
  background: #fff;
}

.planner-title {
  font-size: 17px;
  font-weight: 800;
  margin-bottom: 12px;
}

.planner-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.planner-tab {
  padding: 4px 14px;
  border-radius: var(--radius-pill);
  border: 1px solid #d0d5dd;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  background: #fff;
  color: var(--text-dark);
}

.planner-tab.active {
  border-color: var(--text-dark);
  background: #f0f2f5;
}

.planner-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.planner-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.planner-list a {
  font-size: 12px;
  color: #333;
}

.planner-list a:hover {
  color: var(--primary-blue);
  text-decoration: underline;
}
</style>