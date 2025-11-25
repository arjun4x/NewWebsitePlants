// app/layout.tsx
import type { ReactNode } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
// import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
  <>   
       <Header />
        <main>{children}</main>
        <Footer />

  </>

  );
}
