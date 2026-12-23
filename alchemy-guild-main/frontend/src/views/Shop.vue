<template>
  <div class="shop-background">
    <main class="shop-page">

      <!-- Вызов уведомления -->
      <div v-if="purchaseMessage" class="purchase-notification">
        {{ purchaseMessage }}
      </div>

      <div class="page-header">
        <h1>Магазин зелий</h1>
        <p>Приобретайте базовые зелья для своей коллекции.</p>
      </div>

      <!-- Шаблон карточки -->
      <!-- Для каждого товара передается объект и подписывается событие -->
      <div class="shop-potion-list">
        <div
          v-for="potion in potions"
          :key="potion.tokenId"
          class="potion-item"
        >
          <ShopPotionCard
            :potion="potion"
            @purchased="showPurchaseMessage"
          />
        </div>

        <!-- Шаблон полки -->
        <!-- 2 ряда, row принимает 1 и 2 -->
        <!-- Полка ставится на четные строки - под товарами, растягивается -->
        <div
          v-for="row in Math.ceil(potions.length / 5)"
          :key="'shelf-' + row"
          class="shelf-image"
          :style="{ gridRow: row * 2, gridColumn: '1 / -1' }"
        ></div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { potions } from '../data/potions'
import ShopPotionCard from '../components/ShopPotionCard.vue'
import { ref, onUnmounted } from 'vue'
import '../assets/Shop.css'

// Реактивная строка для текста уведомления
const purchaseMessage = ref('')
let notificationTimer = null

// Показ уведомления о покупке
function showPurchaseMessage() {
  purchaseMessage.value = 'Покупка прошла'
  // Отмена предыдущего таймера
  clearTimeout(notificationTimer)
  // Таймер на 2 сек
  notificationTimer = setTimeout(() => {
    purchaseMessage.value = ''
  }, 2000)
}

// Хук жизненного цикла для отмены таймера
onUnmounted(() => {
  clearTimeout(notificationTimer)
})
</script>