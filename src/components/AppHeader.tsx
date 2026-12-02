import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { to: "/dashboard", label: "Practice" },
  { to: "/study-plan", label: "Study plan" },
  { to: "/flashcards", label: "Flashcards" },
  { to: "/formulas", label: "Formulas" },
  { to: "/analytics", label: "Progress" },
];

/** Top bar for signed-in pages. */
const AppHeader = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({ title: "Couldn't sign out", description: "Check your connection and try again.", variant: "destructive" });
      return;
    }
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link to="/dashboard" aria-label="OlympiadOS practice">
          <Logo className="text-base" />
        </Link>
        <nav aria-label="Main" className="-mx-1 flex flex-1 items-center gap-1 overflow-x-auto px-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <ThemeToggle />
        <Button variant="ghost" size="sm" onClick={signOut} className="text-muted-foreground">
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Sign out</span>
        </Button>
      </div>
    </header>
  );
};

export default AppHeader;
