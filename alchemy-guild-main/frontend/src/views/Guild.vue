<template>
  <main class="guild-page">
    <section class="notice-board">
      <div class="placeholder-text">Доска заданий гильдии</div>

      <!-- Контейнер с карточками заданий -->
      <!-- Для карточки task из currentTasks создается блок -->
      <div class="tasks-grid">
        <div
          v-for="task in currentTasks"
          :key="task.id"
          class="task-wrapper"
        >
          <!-- Одна карточка с обработкой клика -->
          <button
            class="task-card"
            :disabled="completedTaskIds.includes(task.id)"
            @click="selectedTask = task"
          >
            <span class="task-name">{{ task.title }}</span>

            <span class="task-reward">
              Вознаграждение: {{ task.reward }}
            </span>

            <span class="task-experience">
              Очки опыта: {{ task.experience }}
            </span>

            <span v-if="activeTaskId === task.id" class="accepted-label">
              Задание выбрано
            </span>
            <span v-if="completedTaskIds.includes(task.id)" class="completed-label">
              Выполнено
            </span>
          </button>
        </div>
      </div>
    </section>

    <!-- Модальное окно задания -->
    <div
      v-if="selectedTask"
      class="modal-overlay"
      @click.self="selectedTask = null"
    >
      <div class="task-modal">

        <h2>{{ selectedTask.title }}</h2>

        <p class="modal-description">
          {{ selectedTask.description }}
        </p>

        <ul class="requirements">
          <li
            v-for="requirement in selectedTask.requirements"
            :key="requirement"
          >
            {{ requirement }}
          </li>
        </ul>

        <div class="modal-footer">
          <div class="modal-rewards">
            <span class="modal-reward">
              Вознаграждение: {{ selectedTask.reward }}
            </span>

            <span class="modal-experience">
              Очки опыта: {{ selectedTask.experience }}
            </span>
          </div>

          <!-- Если активное задание = открытому: уже выбрано -->
          <!-- Иначе проверка - есть ли активное задание -->
          <!-- Если есть активное - надо выполнить, иначе принять -->
          <button
            class="accept-button"
            :disabled="activeTaskId !== null"
            @click="acceptTask(selectedTask)"
          >
            {{
              activeTaskId === selectedTask.id
                ? 'Уже выбрано'
                : activeTaskId !== null
                  ? 'Сначала завершите текущее задание'
                  : 'Принять задание'
            }}
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { currentTasks, activeTaskId, completedTaskIds, selectTask } from '../stores/tasks'
import '../assets/Guild.css'

const selectedTask = ref(null)

// Функция принятия задания
function acceptTask(task) {
  // Если задание уже выбрано, новое выбрать нельзя
  if (activeTaskId.value !== null) return

  selectTask(task.id)
  selectedTask.value = null
}
</script>