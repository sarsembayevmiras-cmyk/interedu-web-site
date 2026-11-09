import {getChatGPTUser} from '@/app/chatgpt-auth';
export async function isOwner(){const user=await getChatGPTUser();return user?.email.toLowerCase()==='mikokaz777@gmail.com';}
