export class Tweet {
  constructor(url, token) {
    this.url = url;
    this.token = token;
  }

  async fetchTweets(query) {
    const response = await fetch (`${this.url}${query}`, {
      method: "GET",
      headers: {
        "xc-token": this.token
      }
    })

    return await response.json()
  } 
}
