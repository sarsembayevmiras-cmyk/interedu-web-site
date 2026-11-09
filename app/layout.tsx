import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={icons:{icon:'/favicon.svg'},title:'InterEdu — Студенты и продукты',description:'Рабочее пространство InterEdu: поступление, оплаты и сопровождение студентов.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ru"><body>{children}</body></html>}
