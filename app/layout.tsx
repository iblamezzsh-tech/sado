import type { Metadata } from "next";
import "./design-tokens.css";
import "./globals.css";
import "./themes.css";
export const metadata: Metadata={title:"Sado AI — muloqot yordamchisi",description:"Imo-ishora, matn va ovoz orqali muloqot uchun tajribaviy vosita."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="uz"><body>{children}</body></html>}
