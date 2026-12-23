<template>
  <article class="shop-potion-card">
    <div class="potion-image">
      <!-- Вставляется найденная картинка -->
      <img
        v-if="getPotionImage(potion.color)"
        :src="getPotionImage(potion.color)"
        :alt="potion.name"
      />
    </div>

    <div class="potion-summary">
      <h3>{{ potion.name }}</h3>
      <span class="rarity">Редкость: {{ potion.rarity }}</span>
      <p class="potion-effect">{{ potion.mainEffect }}</p>
    </div>

    <div class="potion-stats">
      <p>Сила: {{ potion.strength }}%</p>
      <p>Длительность: {{ formatDuration(potion.duration) }}</p>
      <p>
        Побочный эффект:
        {{ potion.sideEffect || 'Отсутствует' }}
      </p>
      <div class="potion-footer">
        <span class="potion-price">Цена: {{ potion.price }} монет</span>

        <div class="purchase-controls">
          <div class="quantity-control">
            <button
              class="quantity-button"
              :disabled="quantity === 0"
              @click="quantity--"
            >
              -
            </button>

            <span class="quantity">{{ quantity }}</span>

            <button
              class="quantity-button"
              @click="quantity++"
            >
              +
            </button>
          </div>

          <button
            class="buy-button"
            :disabled="quantity === 0"
            @click="buyPotion"
          >
            Купить
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { getPotionImage } from '../utils/potionImages'
import { ref } from 'vue'
import { addPotions } from '../stores/potions'
import '../assets/ShopPotionCard.css'

// PotionCard - шаблон, он не знает какое зелье показывать
// Родитель с помощью пропса передает объект для отображения
const props = defineProps({
  potion: {
    type: Object,
    required: true
  }
})

// Механизм событий между дочерним эл-ом и родителем
const emit = defineEmits(['purchased'])

const quantity = ref(0)

function buyPotion() {
  if (quantity.value === 0) return

  const purchasedQuantity = quantity.value

  addPotions(props.potion, purchasedQuantity)

  // Отправляет событие 'purchased' родителю с аргументом purchasedQuantity
  emit('purchased', purchasedQuantity)

  quantity.value = 0
}

const formatDuration = (seconds) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  if (remainingSeconds === 0) {
    return `${minutes} мин.`
  }

  return `${minutes} мин. ${remainingSeconds} сек.`
}
</script>