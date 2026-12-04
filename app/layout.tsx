import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'NestGhana | Find Your Next Space',description:'Demo preview rental marketplace for rooms, homes, hostels, shops and office spaces across Ghana.',icons:{icon:'/nestghana-logo.png'},openGraph:{title:'NestGhana — Find Your Next Space',description:'Sample demo listings across Ghana.',images:['/nestghana-logo.png']},twitter:{card:'summary_large_image',title:'NestGhana — Find Your Next Space',images:['/nestghana-logo.png']}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
