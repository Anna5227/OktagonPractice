<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-columns">
        <ul class="footer-col">
          <li><a href="#">Подробнее</a></li>
          <li><a href="#">О нас</a></li>
          <li><a href="#">Партнерам</a></li>
          <li><a href="#">Поездки</a></li>
        </ul>

        <ul class="footer-col">
          <li><a href="#">Справка</a></li>
          <li><a href="#">Настройки конфиденциальности</a></li>
          <li><a href="#" @click.prevent="$emit('open-auth', 'login')">Войти</a></li>
        </ul>

        <ul class="footer-col">
          <li><a href="#">Политика использования файлов cookie</a></li>
          <li><a href="#">Политика конфиденциальности</a></li>
          <li><a href="#">Условия предоставления услуг</a></li>
          <li><a href="#">Наши контакты</a></li>
        </ul>
      </div>

      <div class="footer-bottom">
        <span class="copyright">
          TravelPulse © 2020-2025. Поиск лучших туров в любой точке мира.
        </span>
        <button class="currency-pill">Россия - русский ₽ RUB</button>
      </div>
    </div>
  </footer>
</template>

<script setup>
defineEmits(['open-auth'])
</script>

<style scoped>
.footer {
  background-color: var(--primary-blue);
  color: #fff;
  padding: 28px 0 16px;
  font-size: 12px;
}

.footer-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 24px;
  max-width: 760px;
}

.footer-col {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.footer-col a {
  opacity: 0.9;
}

.footer-col a:hover {
  opacity: 1;
  text-decoration: underline;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  font-size: 11px;
  opacity: 0.85;
}

.currency-pill {
  background: #fff;
  color: var(--text-dark);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}
</style>