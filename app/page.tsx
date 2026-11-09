import CRM from './crm';
import {requireChatGPTUser,chatGPTSignOutPath} from './chatgpt-auth';
import {isOwner} from '@/lib/owner';
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/');if(!await isOwner())return <main style={{padding:40}}><h1>Закрытый кабинет InterEdu</h1><p>Доступ к данным студентов есть только у владельца.</p><a href="/apply">Заполнить анкету</a><p><a href={chatGPTSignOutPath('/')} target="_top">Выйти и сменить аккаунт</a></p></main>;return <CRM/>}
