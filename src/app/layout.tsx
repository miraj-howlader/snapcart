import type { Metadata } from "next";
import "./globals.css";
import Provider from "@/provider/Provider";


export const metadata: Metadata = {
  title: "SnapCart",
  description: "10 minutes grocery Delivery app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="w-full min-h-screen bg-linear-to-b from-green-50 to-white"
    >
      <body className="min-h-full flex flex-col">
        <Provider>
       {children}
        </Provider>
        
        </body>
    </html>
  );
}
