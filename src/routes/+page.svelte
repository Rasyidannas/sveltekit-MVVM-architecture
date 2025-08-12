<script lang="ts">
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  let list = data.list

  let page = $state(0);
  let newTweets  

  async function loadPageHandler() {
    page = page + 25
    console.log(page)
    const response = await fetch('/api/pagination', {
      method: 'POST',
      body: JSON.stringify({ page }),
      headers: {
        'content-type': 'application/json'
      }
    })
    newTweets = await response.json()
    
    console.log(newTweets)
  }
</script>

<div class="flex justify-between p-8">
  <h1 class="text-2xl font-bold">All Tweets</h1>
  <button class="btn btn-primary">Add a Tweet</button>
</div>

<div class="px-12 flex flex-col gap-4 my-8">
  {#each list as tweet}
    <div class="p-8 border border-neutral-500 border rounded-md flex flex-col gap-2">
      <p class="text-xs text-neutral-500 hover:text-white"><a href={tweet.user_url} target="_blank">{tweet.user_url}</a></p>
      <p>{tweet.tweet_text}</p>
    </div>
  {/each}
</div>

<div class="w-full flex items-center justify-center">
  <button class="btn btn-primary cursor-pointer" onclick={loadPageHandler}>Load Page</button>
</div>
