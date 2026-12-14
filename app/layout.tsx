import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'LisDo — Um passo de cada vez',description:'Organize tarefas, encontre seu foco e faça espaço para o que importa.',icons:{icon:'/favicon.svg'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
