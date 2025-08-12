import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  const url = 'http://192.168.8.129:8080/api/v2/tables/mvh9xtbmu316goi/records?offset=0&limit=25&where=&viewId=vw29zr83qn0ugsxt'
  try { 
    const response = await fetch (url, {
      method: "GET",
      headers: {
        "xc-token": "D86xvq5k3ljXAykA68FLqvNR8ZnrIDOcwdWSM-HV"
      }
    }) 
    if(!response.ok) {
      throw new Error('Response status: ', response.status)
    }

    const tweets = await response.json(); 

    return tweets
  } catch (err) {
    console.log(err.message);
  }
}
