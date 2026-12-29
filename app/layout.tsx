import type { Metadata } from 'next';
import { Header, Footer } from '@/components/Shell';
import './globals.css';
export const metadata: Metadata = { title: { default: 'Deepak Singh Rajput | Engineering Portfolio', template: '%s | Deepak Singh Rajput' }, description: 'Engineering projects and data systems by Deepak Singh Rajput.', openGraph: { title: 'Deepak Singh Rajput | Engineering Portfolio', description: 'Engineering projects and data systems.', type: 'website' } };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/></body></html>}
