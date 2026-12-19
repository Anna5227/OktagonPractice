<template>
  <section class="tours-section">
    <div class="container">
      <div class="section-header">
        <h2>Найти популярные туры</h2>
        <a href="#" class="see-all">Смотреть все</a>
      </div>

      <div class="tours-grid">
        <article v-for="tour in tours" :key="tour.id" class="tour-card">
          <div class="tour-image">
            <img :src="tour.image" :alt="tour.country" />
          </div>
          <div class="tour-body">
            <div class="tour-country">{{ tour.country }}</div>
            <div class="tour-title">{{ tour.title }}</div>
            <div class="tour-rating">
              <span>{{ tour.rating }}</span>
              <span class="star">★</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { tours } from '../data/mockData'
</script>

<style scoped>
.tours-section {
  padding: 24px 0 36px;
  background: #fff;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.section-header h2 {
  font-size: 17px;
  font-weight: 800;
}

.see-all {
  font-size: 12px;
  color: var(--text-muted);
}

.tours-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.tour-card {
  border: 1px solid #e6e8ec;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #fff;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.tour-card:hover {
  box-shadow: var(--card-shadow);
  transform: translateY(-2px);
}

.tour-image {
  height: 145px;
  padding: 8px 8px 0;
}

.tour-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.tour-body {
  padding: 10px 14px 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.tour-country {
  font-size: 11px;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.tour-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 12px;
  line-height: 1.3;
  flex: 1;
}

.tour-rating {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  font-size: 12px;
  font-weight: 700;
}

.star {
  color: #f5b301;
}

@media (max-width: 820px) {
  .tours-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 540px) {
  .tours-grid {
    grid-template-columns: 1fr;
  }
}
</style>