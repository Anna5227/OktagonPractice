<template>
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>ПОПУЛЯРНЫЕ НАПРАВЛЕНИЯ</h2>
        <a href="#" class="see-all">Смотреть все</a>
      </div>

      <div class="destinations-grid">
        <div
          v-for="item in destinations"
          :key="item.id"
          class="destination-item"
        >
          <div class="circle-wrap">
            <img :src="item.image" :alt="item.name" />
          </div>
          <span class="dest-name">{{ item.name }}</span>
        </div>
      </div>

      <div class="dots">
        <span class="dot active"></span>
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { destinations } from '../data/mockData'
</script>

<style scoped>
.section {
  padding: 36px 0 20px;
  background: #fff;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.section-header h2 {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.4px;
}

.see-all {
  font-size: 12px;
  color: var(--text-muted);
}

.destinations-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 820px;
  margin: 0 auto 18px;
}

.destination-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.circle-wrap {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s ease;
}

.destination-item:hover .circle-wrap {
  transform: scale(1.04);
}

.circle-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dest-name {
  font-size: 13px;
  font-weight: 600;
}

.dots {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #ccc;
}

.dot.active {
  background: var(--primary-blue);
}
</style>