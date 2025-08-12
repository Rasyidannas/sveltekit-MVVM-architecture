export class TweetModel {
  constructor(url, token) {
    this.url = url;
    this.token = token;
  }

  async fetchTweets(query) {
    let response;
    try {
      response = await fetch(`${this.url}${query}`, {
        method: "GET",
        headers: {
          "xc-token": this.token
        }
      });
    } catch (networkError) {
      // This catches things like ERR_CONNECTION_REFUSED
      throw new Error(`Network error: ${networkError.message}`);
    }

    if (!response.ok) {
      // Server responded but with a bad status
      throw new Error(`HTTP ${response.status} - ${response.statusText}`);
    }

    return await response.json();
  }
}
