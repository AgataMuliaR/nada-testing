import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Font resmi brand NĀDĀ (nada-brand/4. Font): Headline, Body, Accent.
const classico = localFont({
  src: [
    { path: "./fonts/URWClassico-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/URWClassico-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/URWClassico-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-classico",
  display: "swap",
});
const karla = localFont({
  src: [
    { path: "./fonts/Karla-VariableFont_wght.ttf", weight: "200 800", style: "normal" },
    { path: "./fonts/Karla-Italic-VariableFont_wght.ttf", weight: "200 800", style: "italic" },
  ],
  variable: "--font-karla",
  display: "swap",
});
const ivyora = localFont({
  src: [
    { path: "./fonts/IvyOraDisplay-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/IvyOraDisplay-LightItalic.ttf", weight: "300", style: "italic" },
    { path: "./fonts/IvyOraDisplay-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/IvyOraDisplay-RegularItalic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-ivyora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
  title: { default: "NĀDĀ — Abaya, a Call to Modesty and Faith", template: "%s — NĀDĀ" },
  description:
    "NĀDĀ (Nafahatul Huda) adalah abaya yang mengajak muslimah berpakaian santun dan dekat dengan nilai Islam, lengkap dengan kisah di balik setiap koleksi.",
  openGraph: { siteName: "NĀDĀ", locale: "id_ID", type: "website" },
};

export const viewport: Viewport = { themeColor: "#F9F6C7" };

// Beberapa ekstensi browser (mis. Bitdefender TrafficLight) menyuntikkan atribut seperti
// `bis_skin_checked` ke HTML sebelum React hidrasi, sehingga muncul peringatan "hydration mismatch"
// padahal kode tidak bersalah. Skrip ini membuang atribut tersebut lebih dulu.
const STRIP_EXTENSION_ATTRS = `(function(){var A=["bis_skin_checked","bis_register"];
function strip(n){if(n&&n.removeAttribute){for(var i=0;i<A.length;i++)n.removeAttribute(A[i]);
if(n.attributes){for(var j=n.attributes.length-1;j>=0;j--){if(/^__processed_/.test(n.attributes[j].name))n.removeAttribute(n.attributes[j].name)}}}}
try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];
if(m.type==="attributes")strip(m.target);
else for(var k=0;k<m.addedNodes.length;k++){var n=m.addedNodes[k];strip(n);
if(n.querySelectorAll){var q=n.querySelectorAll("[bis_skin_checked],[bis_register]");for(var x=0;x<q.length;x++)strip(q[x])}}}
}).observe(document,{attributes:true,childList:true,subtree:true})}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${classico.variable} ${karla.variable} ${ivyora.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: STRIP_EXTENSION_ATTRS }} />
      </head>
      <body className="min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
