import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LogOut, Menu, Award, User } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("x-role");
    localStorage.removeItem("x-user-id");
    localStorage.removeItem("x-user-name");
    localStorage.removeItem("x-user-email");
    window.location.reload();
  };

  const [userName, setUserName] = useState(localStorage.getItem('x-user-name') || 'Gast');
  const [userEmail, setUserEmail] = useState(localStorage.getItem('x-user-email') || '');

  useEffect(() => {
    const handleUserUpdate = () => {
      setUserName(localStorage.getItem('x-user-name') || 'Gast');
      setUserEmail(localStorage.getItem('x-user-email') || '');
    };
    window.addEventListener('user-updated', handleUserUpdate);
    return () => window.removeEventListener('user-updated', handleUserUpdate);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/sessions", label: "Training" },
    { href: "/events", label: "Events" },
    { href: "/statistik", label: "Statistik" },
    { href: "/mitglieder", label: "Mitglieder" },
    { href: "/trainer", label: "Trainer" },
    { href: "/profil", label: "Profil" },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto flex h-14 items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          <div className="flex flex-col leading-none">
            <span className="font-bold tracking-tight text-foreground">VereinsHub</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Management</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href || (link.href !== "/" && location.pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-foreground relative ${isActive ? "text-foreground font-bold" : "text-muted-foreground"
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-5 left-0 right-0 h-0.5 bg-primary rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 mr-2 border-r pr-4 border-border/50">
            <div className="bg-primary/10 text-primary w-8 h-8 rounded-full flex justify-center items-center">
              <User className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold leading-none text-foreground">{userName}</span>
              {userEmail && <span className="text-[10px] text-muted-foreground">{userEmail}</span>}
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-foreground flex gap-2">
            <LogOut className="w-4 h-4" />
            Abmelden
          </Button>
        </div>

        {/* Mobile Navigation (Hamburger Menu) */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-muted"
              >
                <Menu className="w-4 h-4" />
                <span className="sr-only">Menü öffnen</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[250px] sm:w-[300px]">
              <SheetHeader>
                <SheetTitle className="text-left font-bold">Menü</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-8 pl-1">
                <div className="mb-2 pb-4 border-b border-border/50 flex items-center gap-3">
                  <div className="bg-primary/10 text-primary w-10 h-10 rounded-full flex justify-center items-center">
                    <User className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-foreground">{userName}</span>
                    <span className="text-xs text-muted-foreground">{userEmail}</span>
                  </div>
                </div>
                <div className="mb-2">
                  <Button variant="outline" className="w-full flex gap-2 justify-start" onClick={handleLogout}>
                    <LogOut className="w-4 h-4" />
                    Abmelden
                  </Button>
                </div>
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.href || (link.href !== "/" && location.pathname.startsWith(link.href));

                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`text-sm font-medium hover:text-foreground transition-colors py-2 block ${isActive ? "text-primary font-bold" : "text-muted-foreground"
                        }`}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
