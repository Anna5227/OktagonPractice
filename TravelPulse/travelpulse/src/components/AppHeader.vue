<template>
  <header class="header">
    <div class="container">
      <!-- Верхняя панель -->
      <div class="header-top">
        <div class="logo">
          <div class="logo-icon">✈</div>
          <div class="logo-text">
            <span>Travel</span>
            <span>Pulse</span>
          </div>
        </div>

        <div class="header-search">
          <input
            v-model="quickSearch"
            type="text"
            placeholder="Поиск по сайту..."
            class="header-search-input"
          />
          <button class="header-search-btn" aria-label="Поиск">🔍</button>
        </div>

        <div class="header-actions">
          <button class="lang-btn">RUS</button>
          <button class="login-btn" @click="$emit('open-auth', 'login')">
            <span class="user-icon">👤</span>
            <span>Вход</span>
          </button>
          <button class="burger-btn" aria-label="Меню">☰</button>
        </div>
      </div>

      <!-- Табы под шапкой -->
      <div class="header-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="tab-pill"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <span class="tab-icon">{{ tab.icon }}</span>
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

defineEmits(['open-auth'])

const quickSearch = ref('')
const activeTab = ref('tickets')

const tabs = [
  { id: 'tickets', label: 'Только авиабилеты', icon: '✈' },
  { id: 'packages', label: 'Авиабилеты + Отели', icon: '🏷' },
  { id: 'hotels', label: 'Отели', icon: '🛏' }
]
</script>

<style scoped>
.header {
  background-color: var(--primary-blue);
  color: #fff;
  padding: 12px 0 14px;
}

.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 12px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.logo-icon {
  width: 30px;
  height: 30px;
  background: #ff6b00;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.logo-text {
  display: flex;
  flex-direction: column;
  font-weight: 700;
  font-size: 13px;
  line-height: 1.1;
}

.header-search {
  flex: 0 1 420px;
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: var(--radius-pill);
  padding: 4px 12px;
}

.header-search-input {
  flex: 1;
  font-size: 13px;
  color: var(--text-dark);
  padding: 4px 6px;
}

.header-search-btn {
  cursor: pointer;
  font-size: 14px;
  opacity: 0.7;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13px;
}

.lang-btn {
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.login-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #fff;
  cursor: pointer;
  font-size: 13px;
}

.burger-btn {
  color: #fff;
  font-size: 18px;
  cursor: pointer;
}

.header-tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tab-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #fff;
  color: var(--text-dark);
  font-size: 11px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: transform 0.15s ease;
}

.tab-pill.active {
  outline: 2px solid var(--accent-orange);
}

.tab-pill:hover {
  transform: translateY(-1px);
}

.tab-icon {
  font-size: 12px;
}
</style>