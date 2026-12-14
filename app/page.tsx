import {getChatGPTUser,chatGPTSignInPath,chatGPTSignOutPath} from './chatgpt-auth';
import Dashboard from './dashboard';
export const dynamic='force-dynamic';
export default async function Home(){const user=await getChatGPTUser();return <Dashboard name={user?.displayName??null} loginUrl={chatGPTSignInPath('/')} logoutUrl={chatGPTSignOutPath('/')}/>;}
