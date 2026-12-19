<template>
  <div v-if="visible" class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal-card">
      <button class="modal-close" @click="$emit('close')">✕</button>

      <div class="modal-logo">
        <span class="modal-logo-icon">✈</span>
        <span class="modal-logo-text">TravelPulse</span>
      </div>

      <!-- Форма входа -->
      <template v-if="mode === 'login'">
        <h3 class="modal-title">Используйте все свои возможности!</h3>

        <button class="btn-social">Войти с помощью электронной почты</button>
        <button class="btn-social">🌐 Facebook</button>
        <button class="btn-social">🌐 Google</button>
        <button class="btn-social"> Apple</button>

        <div class="divider">или</div>

        <input
          v-model="email"
          type="email"
          class="modal-input"
          placeholder="Адрес электронной почты"
        />
        <input
          v-model="password"
          type="password"
          class="modal-input"
          placeholder="Пароль"
        />

        <label class="remember-row">
          <input type="checkbox" v-model="remember" />
          <span>Запомнить меня</span>
        </label>

        <button class="modal-submit btn-orange" @click="$emit('close')">Войти</button>

        <p class="modal-agreement">
          Продолжая, вы принимаете наши
          <a href="#">Условия предоставления услуг</a> и
          <a href="#">Политику конфиденциальности</a>.
        </p>
      </template>

      <!-- Форма регистрации -->
      <template v-else>
        <h3 class="modal-title">Регистрация</h3>

        <input v-model="regName" type="text" class="modal-input" placeholder="Имя" />
        <input v-model="regSurname" type="text" class="modal-input" placeholder="Фамилия" />
        <input v-model="email" type="email" class="modal-input" placeholder="Адрес электронной почты" />
        <input v-model="password" type="password" class="modal-input" placeholder="Пароль" />
        <input v-model="confirmPassword" type="password" class="modal-input" placeholder="Подтверждение пароля" />

        <label class="remember-row">
          <input type="checkbox" v-model="remember" />
          <span>Я принимаю <a href="#">Условия обслуживания TravelPulse</a></span>
        </label>

        <button class="modal-submit btn-orange" @click="$emit('close')">Зарегистрироваться</button>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  visible: Boolean,
  mode: {
    type: String,
    default: 'login'
  }
})

defineEmits(['close'])

const email = ref('')
const password = ref('')
const remember = ref(false)
const regName = ref('')
const regSurname = ref('')
const confirmPassword = ref('')
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 16px;
}

.modal-card {
  position: relative;
  width: 100%;
  max-width: 340px;
  background: #fff;
  border-radius: 12px;
  padding: 24px 22px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.25);
  text-align: center;
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 14px;
  font-size: 16px;
  color: #666;
  cursor: pointer;
}

.modal-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-bottom: 10px;
}

.modal-logo-icon {
  width: 24px;
  height: 24px;
  background: var(--accent-orange);
  color: #fff;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.modal-logo-text {
  font-weight: 800;
  color: var(--primary-blue);
  font-size: 15px;
}

.modal-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 14px;
}

.btn-social {
  width: 100%;
  padding: 9px;
  margin-bottom: 8px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  background: #f9fafb;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.btn-social:hover {
  background: #f0f2f5;
}

.divider {
  font-size: 11px;
  color: #888;
  margin: 8px 0;
}

.modal-input {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  font-size: 12px;
  margin-bottom: 8px;
}

.remember-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #555;
  margin: 4px 0 12px;
  text-align: left;
}

.remember-row a {
  color: var(--primary-blue);
}

.modal-submit {
  width: 100%;
  padding: 10px;
  font-size: 13px;
}

.modal-agreement {
  font-size: 10px;
  color: #777;
  margin-top: 10px;
}

.modal-agreement a {
  color: var(--primary-blue);
}
</style>