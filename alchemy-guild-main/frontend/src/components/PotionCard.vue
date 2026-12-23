<template>
  <div class="potion-card">
    <div class="potion-visual">
      <div class="potion-image">
        <!-- Вставляется найденная картинка -->
        <img
          v-if="getPotionImage(potion.color)"
          :src="getPotionImage(potion.color)"
        />
      </div>

      <span class="rarity">Редкость: {{ potion.rarity }}</span>
    </div>

    <div class="potion-info">
      <div class="potion-heading">
        <h3>{{ potion.name }}</h3>
      </div>

      <p class="potion-effect">{{ potion.mainEffect }}</p>

      <div class="potion-stats">
        <p>Сила: {{ potion.strength }}%</p>
        <p>Длительность: {{ formatDuration(potion.duration) }}</p>
        <p>
          Побочный эффект:
          {{ potion.sideEffect || 'Отсутствует' }}
        </p>
      </div>

      <div class="potion-footer">
        <span>Цена: {{ potion.price }} монет</span>
        <span>#{{ potion.tokenId }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getPotionImage } from '../utils/potionImages'
import '../assets/PotionCard.css'

// PotionCard - шаблон, он не знает какое зелье показывать
// Родитель с помощью пропса передает объект для отображения
defineProps({
  potion: {
    type: Object,
    required: true
  }
})

const formatDuration = (seconds) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  if (remainingSeconds === 0) {
    return `${minutes} мин.`
  }

  return `${minutes} мин. ${remainingSeconds} сек.`
}
</script>