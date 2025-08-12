import { writable } from 'svelte/store'

export const useCounter = () => {
  const { subscribe, update } = writable(0)
  const increment = () => {
    console.log("Incrementing counter");
    update(prev => prev + 1)
  }
  return { count: { subscribe }, increment }
}