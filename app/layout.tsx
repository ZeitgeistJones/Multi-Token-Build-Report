import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import './mobile.css'
import { ColorThemeProvider } from '@/components/ColorThemeProvider'
import { NormieModeProvider, NORMIE_MODE_STORAGE_KEY } from '@/components/NormieModeProvider'
import AppChrome from '@/components/AppChrome'
import { COLOR_THEME_STORAGE_KEY, CUSTOM_THEME_STORAGE_KEY } from '@/lib/colorThemes'
import { SITE_TITLE } from '@/lib/project'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://matrioshka-build-report.vercel.app'
const SITE_DESCRIPTION = 'A plain English look at Matrioshka Brain and Murmuration, scored and sourced.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_TITLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FAFAFA',
}

const themeBootScript = `(function(){try{
  function ck(n){n=n+'=';var a=document.cookie.split(';');for(var i=0;i<a.length;i++){var s=a[i].replace(/^\\s+/,'');if(s.indexOf(n)===0){try{return decodeURIComponent(s.slice(n.length))}catch(e){return s.slice(n.length)}}}return null}
  function ls(n){try{return localStorage.getItem(n)}catch(e){return null}}
  var c=ls('${CUSTOM_THEME_STORAGE_KEY}')||ck('${CUSTOM_THEME_STORAGE_KEY}');
  if(c){
    var v=JSON.parse(c);
    var bg=v.bg||'#FAFAFA',ac=v.accent||'#3D9A88',dark=v.base==='dark';
    function hr(h){var n=parseInt(h.replace('#',''),16);return[(n>>16)&255,(n>>8)&255,n&255]}
    function sl(h,d){var rgb=hr(h);return'#'+rgb.map(function(x){var r=Math.round(x+d);return Math.max(0,Math.min(255,r)).toString(16).padStart(2,'0')}).join('')}
    var step=dark?-10:10;
    var rgb=hr(ac);
    var style=[
      '--bg:'+bg,
      '--surface-1:'+sl(bg,step),
      '--surface-2:'+sl(bg,step*0.6),
      '--surface-3:'+sl(bg,step*0.3),
      '--border:'+sl(bg,step*2.2),
      '--border-strong:'+(dark?'rgba(255,255,255,0.18)':'rgba(0,0,0,0.18)'),
      '--text-primary:'+(dark?'#F0F0F0':'#111111'),
      '--text-secondary:'+(dark?'#B0B0B0':'#333333'),
      '--text-muted:'+(dark?'#707070':'#666666'),
      '--accent:'+ac,
      '--accent-dim:rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0.12)',
      '--accent-border:rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0.3)'
    ].join(';');
    document.documentElement.setAttribute('style',style);
    return;
  }
  var t=ls('${COLOR_THEME_STORAGE_KEY}')||ck('${COLOR_THEME_STORAGE_KEY}');
  document.documentElement.dataset.colorTheme=t||'light-90s';
}catch(e){}
try{
  if(localStorage.getItem('${NORMIE_MODE_STORAGE_KEY}')!=='0')document.documentElement.dataset.normie='1';
}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <ColorThemeProvider>
          <NormieModeProvider>
            <AppChrome>{children}</AppChrome>
          </NormieModeProvider>
        </ColorThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
