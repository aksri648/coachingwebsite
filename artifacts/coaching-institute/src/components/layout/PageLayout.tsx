import { useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  // Determine if the page has a hero image at the top (Home page)
  const isHome = location === "/";

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />
      <main className={`flex-1 w-full ${!isHome ? 'pt-24' : ''}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
