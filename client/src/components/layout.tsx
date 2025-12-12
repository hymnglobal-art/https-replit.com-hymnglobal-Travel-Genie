import { Link, useLocation } from "wouter";
import { Compass, Map, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const isActive = location === href;
    return (
      <Link href={href}>
        <a className={`text-sm font-medium transition-colors hover:text-primary ${isActive ? "text-primary" : "text-muted-foreground"}`}>
          {children}
        </a>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2">
              <Compass className="h-8 w-8 text-primary" strokeWidth={1.5} />
              <span className="font-serif text-xl font-bold tracking-tight">WanderAI</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink href="/">Planner</NavLink>
            <NavLink href="/destinations">Destinations</NavLink>
            <NavLink href="/pricing">Pricing</NavLink>
            <NavLink href="/blog">Travel Guide</NavLink>
            <div className="flex items-center gap-4 ml-4">
              <Button variant="ghost" size="sm">Log In</Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
                Start Planning
              </Button>
            </div>
          </nav>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/"><a onClick={() => setIsOpen(false)} className="text-lg font-medium">Planner</a></Link>
                <Link href="/destinations"><a onClick={() => setIsOpen(false)} className="text-lg font-medium">Destinations</a></Link>
                <Link href="/pricing"><a onClick={() => setIsOpen(false)} className="text-lg font-medium">Pricing</a></Link>
                <div className="mt-8 flex flex-col gap-4">
                  <Button variant="outline" className="w-full">Log In</Button>
                  <Button className="w-full">Start Planning</Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="h-6 w-6 text-primary" />
              <span className="font-serif text-lg font-bold">WanderAI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Personalized itineraries for modern travelers. Experience the world, stress-free.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Features</a></li>
              <li><a href="#" className="hover:text-primary">Pricing</a></li>
              <li><a href="#" className="hover:text-primary">Affiliates</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">About</a></li>
              <li><a href="#" className="hover:text-primary">Blog</a></li>
              <li><a href="#" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Privacy</a></li>
              <li><a href="#" className="hover:text-primary">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © 2025 WanderAI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
