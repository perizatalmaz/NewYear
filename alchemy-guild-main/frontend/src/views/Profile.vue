<!-- Шаблон карточки -->
<template>
  <main class="collection-page">
    <div class="page-header">

      <button class="reset-button" @click="resetCollection">
        Сбросить коллекцию
      </button>

      <h1>Моя коллекция</h1>

      <p>Здесь собраны все ваши алхимические зелья.</p>

      <div class="task-summary">
        <h2>Задание:</h2>

        <router-link
          v-if="activeTask"
          to="/alchemy"
          class="active-task-link"
        >
          Есть активное задание
        </router-link>

        <p v-else>
          Активных заданий нет
        </p>
      </div>
    </div>

    <div class="collection-info">
      <span>Всего зелий: {{ potions.length }}</span>
    </div>

    <!-- Шаблон карточки -->
    <div class="collection-potion-list">
      <div
        v-for="potion in potions"
        :key="potion.tokenId"
        class="potion-item"
      >
        <PotionCard :potion="potion" />
      </div>

      <!-- Шаблон полки -->
      <!-- кол-во рядов зависит от кол-ва зелий -->
      <!-- Полка ставится на четные строки - под зельями, растягивается -->
      <div
        v-for="row in Math.ceil(potions.length / 3)"
        :key="'shelf-' + row"
        class="shelf-image"
        :style="{ gridRow: row * 2, gridColumn: '1 / -1' }"
      ></div>
    </div>
  </main>
</template>

<script setup>
import { potions, resetPotions } from '../stores/potions'
import { activeTask } from '../stores/tasks'
import PotionCard from '../components/PotionCard.vue'
import '../assets/Profile.css'

// Окно подтверждения браузера
function resetCollection() {
  if (confirm('Вернуть исходную коллекцию зелий? Все созданные зелья будут удалены.')) {
    resetPotions()
  }
}

</script>