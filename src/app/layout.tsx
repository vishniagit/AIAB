import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';
const index=process.env.ALLOW_INDEXING==='true'&&!!process.env.SITE_URL;
export const metadata:Metadata={metadataBase:new URL(process.env.SITE_URL||'http://localhost:3000'),title:{default:'AIAB — Архитектура интеллектуального бизнеса',template:'%s | AIAB'},description:'AI-аудит, стратегия, архитектурное проектирование и интеграция AI в бизнес.',robots:{index,follow:index},openGraph:{type:'website',locale:'ru_RU',siteName:'AIAB'}};
const websiteSchema=index?{'@context':'https://schema.org','@type':'WebSite',name:'AI Architecture Bureau (AIAB)',url:new URL('/',process.env.SITE_URL).href,inLanguage:'ru'}:null;
export default function RootLayout({children}:{children:ReactNode}){return <html lang="ru"><body>{websiteSchema&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteSchema).replace(/</g,'\\u003c')}}/>}<a className="skip" href="#main">К содержанию</a><Header/><main id="main">{children}</main><Footer/></body></html>}
