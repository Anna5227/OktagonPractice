<template>
  <section class="hero">
    <div class="container">
      <h1 class="hero-title">Миллионы выгодных путешествий. Один умный поиск.</h1>

      <div class="search-bar">
        <!-- Откуда -->
        <div class="search-field" ref="fromRef">
          <label>Откуда</label>
          <input
            type="text"
            v-model="form.from"
            placeholder="Иркутск (IKT)"
            @focus="activeDropdown = 'from'"
          />
          <div v-if="activeDropdown === 'from'" class="dropdown">
            <div
              v-for="item in airports"
              :key="item"
              class="dropdown-item"
              @click="selectFrom(item)"
            >
              {{ item }}
            </div>
          </div>
        </div>

        <!-- Куда -->
        <div class="search-field" ref="toRef">
          <label>Куда</label>
          <input
            type="text"
            v-model="form.to"
            placeholder="Страна, город..."
            @focus="activeDropdown = 'to'"
          />
          <div v-if="activeDropdown === 'to'" class="dropdown">
            <div
              v-for="item in citiesTo"
              :key="item"
              class="dropdown-item"
              @click="selectTo(item)"
            >
              {{ item }}
            </div>
          </div>
        </div>

        <!-- Дата вылета -->
        <div class="search-field" ref="dateRef">
          <label>Выберите дату</label>
          <input
            type="text"
            v-model="form.dateFrom"
            placeholder="Выбрать дату"
            @focus="activeDropdown = 'date'"
          />
          <div v-if="activeDropdown === 'date'" class="dropdown calendar-dropdown">
            <div class="calendar-header">Март 2025</div>
            <div class="calendar-grid">
              <span v-for="d in 31" :key="d" class="cal-day" @click="selectDate(d)">
                {{ d }}
              </span>
            </div>
            <button class="cal-apply" @click="activeDropdown = null">Выбрать дату вылета</button>
          </div>
        </div>

        <!-- Дата возврата -->
        <div class="search-field">
          <label>Выберите дату</label>
          <input
            type="text"
            v-model="form.dateTo"
            placeholder="Выбрать дату"
            @focus="activeDropdown = 'date2'"
          />
        </div>

        <!-- Кол-во людей -->
        <div class="search-field">
          <label>Кол-во людей</label>
          <input
            type="text"
            :value="travelersLabel"
            readonly
            @click="activeDropdown = 'guests'"
          />
          <div v-if="activeDropdown === 'guests'" class="dropdown guests-dropdown">
            <div class="guest-row">
              <span>Взрослые</span>
              <div class="counter">
                <button @click="adults = Math.max(1, adults - 1)">-</button>
                <span>{{ adults }}</span>
                <button @click="adults++">+</button>
              </div>
            </div>
            <div class="guest-row">
              <span>Дети</span>
              <div class="counter">
                <button @click="children = Math.max(0, children - 1)">-</button>
                <span>{{ children }}</span>
                <button @click="children++">+</button>
              </div>
            </div>
            <button class="cal-apply" @click="activeDropdown = null">Готово</button>
          </div>
        </div>

        <!-- Класс -->
        <div class="search-field">
          <label>Класс</label>
          <input
            type="text"
            :value="form.travelClass"
            readonly
            @click="activeDropdown = 'class'"
          />
          <div v-if="activeDropdown === 'class'" class="dropdown">
            <div
              v-for="cls in travelClasses"
              :key="cls"
              class="dropdown-item"
              @click="selectClass(cls)"
            >
              {{ cls }}
            </div>
          </div>
        </div>

        <!-- Кнопка поиска -->
        <button class="search-submit btn-orange" @click="handleSearch">
          Поиск
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { airports, citiesTo, travelClasses } from '../data/mockData'

const activeDropdown = ref(null)

const form = reactive({
  from: 'Иркутск (IKT)',
  to: '',
  dateFrom: '',
  dateTo: '',
  travelClass: 'Эконом'
})

const adults = ref(1)
const children = ref(0)

const travelersLabel = computed(() => {
  const parts = [`${adults.value} взрослый`]
  if (children.value > 0) {
    parts.push(`${children.value} детей`)
  }
  return parts.join(', ')
})

const selectFrom = (val) => {
  form.from = val
  activeDropdown.value = null
}

const selectTo = (val) => {
  form.to = val
  activeDropdown.value = null
}

const selectDate = (day) => {
  form.dateFrom = `${String(day).padStart(2, '0')}.03.2025`
  activeDropdown.value = null
}

const selectClass = (cls) => {
  form.travelClass = cls
  activeDropdown.value = null
}

const handleSearch = () => {
  alert(`Поиск туров:\nОткуда: ${form.from}\nКуда: ${form.to || 'Любое направление'}\nКласс: ${form.travelClass}\nПассажиры: ${travelersLabel.value}`)
}

const closeOnOutside = (e) => {
  if (!e.target.closest('.search-field')) {
    activeDropdown.value = null
  }
}

onMounted(() => document.addEventListener('click', closeOnOutside))
onBeforeUnmount(() => document.removeEventListener('click', closeOnOutside))
</script>

<style scoped>
.hero {
  background-color: var(--primary-blue);
  color: #fff;
  padding: 20px 0 28px;
}

.hero-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 16px;
}

.search-bar {
  display: grid;
  grid-template-columns: 1.1fr 1.1fr 0.9fr 0.9fr 0.9fr 0.8fr auto;
  gap: 8px;
  align-items: end;
}

.search-field {
  position: relative;
  background: #fff;
  border-radius: var(--radius-sm);
  padding: 6px 10px;
  color: var(--text-dark);
}

.search-field label {
  display: block;
  font-size: 10px;
  color: var(--text-muted);
  margin-bottom: 2px;
}

.search-field input {
  width: 100%;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dark);
  cursor: pointer;
}

.dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 220px;
  max-height: 240px;
  overflow-y: auto;
  background: #fff;
  color: var(--text-dark);
  border-radius: var(--radius-sm);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  padding: 6px 0;
  z-index: 50;
}

.dropdown-item {
  padding: 8px 14px;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.15s;
}

.dropdown-item:hover {
  background: #f0f5ff;
  color: var(--primary-blue);
}

.calendar-dropdown {
  width: 240px;
  padding: 12px;
}

.calendar-header {
  font-weight: 700;
  font-size: 13px;
  text-align: center;
  margin-bottom: 8px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 10px;
}

.cal-day {
  text-align: center;
  font-size: 12px;
  padding: 4px;
  border-radius: 4px;
  cursor: pointer;
}

.cal-day:hover {
  background: var(--primary-blue);
  color: #fff;
}

.cal-apply {
  width: 100%;
  background: var(--primary-blue);
  color: #fff;
  padding: 7px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}

.guests-dropdown {
  width: 210px;
  padding: 12px;
}

.guest-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  margin-bottom: 10px;
}

.counter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.counter button {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #eee;
  cursor: pointer;
  font-weight: 700;
}

.search-submit {
  height: 44px;
  padding: 0 24px;
  font-size: 14px;
}

@media (max-width: 960px) {
  .search-bar {
    grid-template-columns: repeat(2, 1fr);
  }
  .search-submit {
    grid-column: span 2;
  }
}
</style>