import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'NestGhana | Find Your Next Space',description:'NestGhana connects renters with rooms, homes, hostels, shops and office spaces across Ghana.',icons:{icon:'/nestghana-logo-transparent.png'},openGraph:{title:'NestGhana — Find Your Next Space',description:'Browse clear sample demo listings across Ghana.',images:['/nestghana-logo-transparent.png']},twitter:{card:'summary_large_image',title:'NestGhana — Find Your Next Space',images:['/nestghana-logo-transparent.png']}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
