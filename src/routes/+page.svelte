<script lang="ts">
  import type { PageProps } from './$types';
  import testViewModel  from '$lib/viewmodels/testViewModel.svelte';
  import { tweetViewModel } from '$lib/viewmodels/tweetViewModel.svelte';
  
  const url = 'http://192.168.8.129:8080/api/v2/tables/mvh9xtbmu316goi/records';
  const query = '?offset=0&limit=25&where=&viewId=vw29zr83qn0ugsxt';
  const token = 'D86xvq5k3ljXAykA68FLqvNR8ZnrIDOcwdWSM-HV';
  
  const tweets = tweetViewModel(url, token, query);
  console.log(tweets.isLoading, tweets.isError, tweets.errorMessage);

  const test = testViewModel();
  const incrementHandler = () => {
    console.log("Incrementing counter");
    test.isIncrementing = true
  }
</script>

<!-- <span class="text-white">{$subscribe}</span> -->
<span class="text-white">{test.count} <button onclick={incrementHandler}>Increment</button></span>

<div class="flex justify-between p-8">
  <h1 class="text-2xl font-bold">All Tweets</h1>
  <button class="btn btn-primary">Add a Tweet</button>
</div>

<div class="px-12 flex flex-col gap-4 my-8">
  {#if tweets.isLoading}
    <p class="text-white">Loading...</p>
  {:else if tweets.isError}
    <p class="text-red-500">Error{tweets.errorMessage}</p>
  {/if}
  {#each tweets.allTweets as tweet}
    <div class="p-8 border border-neutral-500 border rounded-md flex flex-col gap-2">
      <p class="text-xs text-neutral-500 hover:text-white"><a href={tweet.user_url} target="_blank">{tweet.user_url}</a></p>
      <p>{tweet.tweet_text}</p>
    </div>
  {/each}
</div>

<div class="w-full flex items-center justify-center">
  <button class="btn btn-primary cursor-pointer" onclick={loadPageHandler}>Load Page</button>
</div>
