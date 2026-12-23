<template>
  <header class="main-header">
    <div class="header-container">

      <!-- Логотип -->
      <router-link to="/" class="logo">
        <span class="logo-text">Potion-game</span>
      </router-link>

      <!-- Для авторизованных: навигация + меню игрока -->
      <template v-if="currentUser">
        <nav class="main-nav">
          <router-link to="/profile" class="nav-link">
            Коллекция
          </router-link>

          <router-link to="/alchemy" class="nav-link">
            Алхимический стол
          </router-link>

          <router-link to="/guild" class="nav-link">
            Гильдия
          </router-link>

          <router-link to="/marketplace" class="nav-link">
            Маркетплейс
          </router-link>
        </nav>

        <div class="user-menu">
          <button class="user-button" @click="toggleMenu">
            <span class="user-avatar">{{ currentUser[0].toUpperCase() }}</span>
          </button>

          <div v-if="showMenu" class="dropdown-menu">
            <div class="user-info">
              <div class="user-name">{{ currentUser }}</div>
              <div class="user-rank">{{ rank }}</div>
              <div class="user-xp">Очки опыта: {{ experience }} xp</div>
            </div>

            <div class="dropdown-divider"></div>

            <button class="logout-button" @click="handleLogout">
              Выйти
            </button>
          </div>
        </div>
      </template>

      <!-- Для неавторизованных: кнопка входа -->
      <router-link v-else to="/login" class="login-link">
        Войти
      </router-link>

    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { currentUser, logout } from '../stores/auth'
import { experience, rank } from '../stores/experience'
import '../assets/Header.css'

const showMenu = ref(false)
const router = useRouter()

// Переключение меню
const toggleMenu = () => {
  showMenu.value = !showMenu.value
}

const handleLogout = () => {
  showMenu.value = false
  logout()
  router.push('/')
}
</script>