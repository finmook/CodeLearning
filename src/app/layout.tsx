import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Thai } from "next/font/google";
import { Footer, Header } from "@/components/chrome";
import { PrefsProvider } from "@/components/prefs";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const plexThai = IBM_Plex_Sans_Thai({ variable: "--font-plex-thai", weight: ["400", "500", "600", "700"], subsets: ["thai"] });

export const metadata: Metadata = {
  title: { default: "Fieldnotes — syntax, challenges & cheat sheets", template: "%s · Fieldnotes" },
  description:
    "Learn the syntax and principles of Python, TypeScript, Node.js, Next.js, Prisma, Spring Boot, Docker, Kubernetes and design patterns. Drill challenges, solve interview problems and keep cheat sheets.",
};

// Runs before first paint so there is no light/dark flash.
const themeScript = `try{var t=JSON.parse(localStorage.getItem('fn:theme'));if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;var l=JSON.parse(localStorage.getItem('fn:lang'));if(l)document.documentElement.lang=l}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${plexThai.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <PrefsProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </PrefsProvider>
      </body>
    </html>
  );
}
