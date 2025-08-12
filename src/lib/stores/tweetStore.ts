import { writable } from "svelte/store";

export const tweetStore = (() => {
  const { subscribe, update } = writable({
    isLoading: false,
    isError: false,
    errorMessage: '',
    tweets: []
  });

  const setLoading = (loading) =>
    update(state => ({ ...state, isLoading: loading }));

  const setError = (error) =>
    update(state => ({
      ...state,
      isError: error
    }));
  
  const setErrorMessage = (message) =>
    update(state => ({
      ...state,
      errorMessage: message
    }));

  const setTweets = (tweets) =>
    update(state => ({ ...state, tweets }));

  const reset = () =>
    update(() => ({
      isLoading: false,
      isError: false,
      errorMessage: '',
      tweets: []
    }));

  return {
    subscribe,   // <-- must be here at top level
    setLoading,
    setError,
    setTweets,
    setErrorMessage,
    reset
  };
})(); // <-- call the IIFE here!
