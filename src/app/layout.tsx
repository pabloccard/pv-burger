import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pack de Artes para Hamburgueria | Artes Editáveis",
  description:
    "Pack de Artes Editáveis para Hamburgueria. Um pacote completo pronto para você abrir no celular ou computador, colocar a sua logo, seus lanches e preços e baixar para postar em menos de 5 minutos.",
};

export const viewport = {
  themeColor: "#010101",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Script id="sentinel-tracker" strategy="afterInteractive">
          {`
(function(s,e,n,t,i){s[n]=s[n]||function(){(s[n].q=s[n].q||[]).push(arguments)};
var js=e.createElement('script');js.async=1;js.src=t+'?tid='+i;
e.head.appendChild(js)})(window,document,'sentinel','https://track.pablocastilho.com/api/t/tracker.js','ece68b0f-29f4-4c1f-a11e-14c69436679c');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
