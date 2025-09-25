import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// The defineStore function will create a special type of object, the object created by this function will have its data tracked
// Pinia is meant to be used globally:
  // - Multiple components can change the data, it is important to keep track of those changes,
  //   determine which change should be applied and what to send to other components

// Pinia can handle this easily: any time a change occurs in your state, every component will be notified of the updates
// it'll make sure every component is in sync with the state
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})
