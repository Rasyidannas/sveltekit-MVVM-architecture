import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
  const { page } = await request.json();
  const url = `http://192.168.8.129:8080/api/v2/tables/mvh9xtbmu316goi/records?offset=${page}&limit=25&where=&viewId=vw29zr83qn0ugsxt`
  console.log("url in server", url)
  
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

    return json(tweets);
  } catch (err) {
    console.log(err.message);
    error(404, "Page is not found")
  }
}
