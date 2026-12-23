import { ref, watch } from 'vue'
import { potions as initialPotions } from '../data/potions'
import { currentUser } from './auth'

// Формирование ключа для localStorage с учетом пользователя
// Базовое имя_имя текущего юзера
// Если юзер есть, вернется строка 'базовоеИмя_юзер', иначе null
function storageKey(base) {
  return currentUser.value ? `${base}_${currentUser.value}` : base
}

// Загрузка всей коллекции
// Возвращается массив сохраненной коллекции
function loadPotions() {
  try {
    const savedPotions = localStorage.getItem(storageKey('potions'))
    if (savedPotions) {
      return JSON.parse(savedPotions)
    }
  } catch (error) {
    console.error('Не удалось загрузить коллекцию зелий:', error)
  }
  return [...initialPotions]
}

// Массив коллекции
export const potions = ref(loadPotions())

// Добавляет несколько новых зелий в коллекцию
export function addPotions(potion, quantity) {
  // Получается новый массив с id зелий в коллекции
  const existingIds = potions.value
    .map(item => Number(item.tokenId))
    .filter(id => Number.isFinite(id))

  let nextTokenId = Math.max(0, ...existingIds) + 1

  // Новый массив длиной quantity
  // Копируются все поля исходного зелья, 
  // а в кач-ве id приваивается новый id
  const newPotions = Array.from({ length: quantity }, () => ({
    ...potion,
    tokenId: String(nextTokenId++)
  }))

  // Добавление элементов в начало массива
  potions.value.unshift(...newPotions)
}

// Возвращение исходной коллекции
export function resetPotions() {
  potions.value = [...initialPotions]
}

// Сохранение новой коллекции
watch(
  potions,
  (newPotions) => {
    try {
      localStorage.setItem(storageKey('potions'), JSON.stringify(newPotions))
    } catch (error) {
      console.error('Не удалось сохранить коллекцию зелий:', error)
    }
  },
  { deep: true }
)
