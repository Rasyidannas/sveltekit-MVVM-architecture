import { useCounter } from "$lib/stores/testStore";

function testViewModel() {
	const { count, increment } = useCounter();
	
  let isIncrementing = $state(false);
  let currentCount = $state(0);

  // Keep currentCount in sync with the store
  count.subscribe(value => {
    currentCount = value;
  });

  // Reactively run increment when isIncrementing changes
  $effect(() => {
    if (isIncrementing) {
      increment();
      isIncrementing = false; // Reset after incrementing
    }
  });

  return {
    get count() {
      return currentCount;
    },
    set isIncrementing(value) {
      isIncrementing = value;
    }
  };
}

export default testViewModel;
