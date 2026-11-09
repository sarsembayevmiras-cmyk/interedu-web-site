import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={icons:{icon:'/favicon.svg'},title:'InterEdu CRM — рабочее пространство',description:'Закрытая CRM InterEdu: заявки с сайта, студенты, документы, оплаты и следующие контакты.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ru"><body>{children}</body></html>}
