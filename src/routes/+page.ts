import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { TweetModel } from '../lib/models/servers/tweetsModel.ts';

export const load: PageLoad = async () => {
  const url = 'http://192.168.8.129:8080/api/v2/tables/mvh9xtbmu316goi/records';
  const query = '?offset=0&limit=25&where=&viewId=vw29zr83qn0ugsxt';
  const token = 'D86xvq5k3ljXAykA68FLqvNR8ZnrIDOcwdWSM-HV';

  const tweetModel = new TweetModel(url, token);
  const tweets = await tweetModel.fetchTweets(query);

  return { tweets };
}
