/**
* ViewModel will contain state and function handler to view,
* You can interact with modle and store from here
*/
import { TweetModel } from '../models/servers/tweetsModel.ts'
import { tweetStore } from '$lib/stores/tweetStore.js';

const { setLoading, setError, setTweets, setErrorMessage } = tweetStore;

export const tweetViewModel = (url, token, query) => {
  let isLoading = $state(false);
  let isError = $state(false);
  let errorMessage = $state('');
  let tweets = $state([]); // Reactive array to hold tweets
  
  const tweetModel = new TweetModel(url, token)
  
  const fetchTweet = async () => {
    try { 
      setLoading(true);

      const data = await tweetModel.fetchTweets(query); // will throw on error
      setTweets(data.list || []); // safely handle if list missing

      setError(false); 
      setErrorMessage(""); // clear previous error
    } catch (err) {
      console.error("Error fetching tweets:", err);
      setError(true);
      setErrorMessage(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  tweetStore.subscribe(value => {
    isLoading = value.isLoading;
    isError = value.isError;
    errorMessage = value.errorMessage;
    tweets = value.tweets; // Update reactive tweets array
  });

  $effect(() => {
    console.log("Effect is running")
    fetchTweet()
  })
  
  return {
    get values() {
      return {
        isLoading,
        isError,
        errMessage,
        tweets
      }
    },
    get allTweets() {
      return tweets;
    },
    get isLoading() {
      return isLoading;
    },
    get isError() {
      return isError;
    },
    get errorMessage() {
      return errorMessage;
    },
  }
}

///THis is using a class///

// import { TweetModel } from '../models/servers/tweetsModel.ts';
// import { tweetStore } from '$lib/stores/tweetStore.js';
//
// export class TweetViewModel {
//   #tweetModel;
//   #unsubscribe;
//
//   constructor(
//       public url: string, 
//       public token: string, 
//       public query: string,
//     ) {
//     this.isLoading = $state(false);
//     this.isError = $state(false);
//     this.errorMessage = $state('');
//     this.tweets = $state([]);
//
//     this.#tweetModel = new TweetModel(url, token);
//
//     // Subscribe to store updates
//     this.#unsubscribe = tweetStore.subscribe((value) => {
//       this.isLoading = value.isLoading;
//       this.isError = value.isError;
//       this.errorMessage = value.errorMessage;
//       this.tweets = value.tweets;
//     });
//
//     $effect(() => {
//       console.log("Effect is running");
//       this.fetchTweets();
//     });
//   }
//
//   async fetchTweets() {
//     const { setLoading, setError, setTweets, setErrorMessage } = tweetStore;
//     try {
//       setLoading(true);
//
//       const data = await this.#tweetModel.fetchTweets(this.query);
//       setTweets(data.list || []);
//
//       setError(false);
//       setErrorMessage("");
//     } catch (err) {
//       console.error("Error fetching tweets:", err);
//       setError(true);
//       setErrorMessage(err.message || "Unknown error");
//     } finally {
//       setLoading(false);
//     }
//   }
//
//   get values() {
//     return {
//       isLoading: this.isLoading,
//       isError: this.isError,
//       errorMessage: this.errorMessage,
//       tweets: this.tweets,
//     };
//   }
//
//   get allTweets() {
//     return this.tweets;
//   }
//
//   destroy() {
//     if (this.#unsubscribe) this.#unsubscribe();
//   }
// }
