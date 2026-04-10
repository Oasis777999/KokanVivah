import { Button } from "@/components/ui/button";
import { EMPTY_PROFILE_SEARCH } from "@/types/profile";
import { Link, useRouter } from "@tanstack/react-router";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = router.state.location.pathname;

  const isActive = (to: string) => pathname === to;

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="nav-logo"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-warm">
              <Heart className="w-4 h-4 text-primary-foreground fill-current" />
            </div>
            <span className="font-display font-bold text-lg md:text-xl leading-tight text-foreground group-hover:text-primary transition-colors duration-200">
              Aethelred
              <span className="text-primary"> Matrimonials</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            <Link
              to="/"
              className={`text-sm font-medium transition-colors duration-200 relative py-1 ${isActive("/") ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full" : "text-foreground hover:text-primary"}`}
              data-ocid="nav-link-home"
            >
              Home
            </Link>
            <Link
              to="/profiles"
              search={EMPTY_PROFILE_SEARCH}
              className={`text-sm font-medium transition-colors duration-200 relative py-1 ${isActive("/profiles") ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full" : "text-foreground hover:text-primary"}`}
              data-ocid="nav-link-profiles"
            >
              Profiles
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors duration-200 relative py-1 ${isActive("/about") ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full" : "text-foreground hover:text-primary"}`}
              data-ocid="nav-link-about-us"
            >
              About Us
            </Link>
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-warm font-semibold rounded-full px-5"
              data-ocid="nav-cta-register"
            >
              <Link to="/profiles" search={EMPTY_PROFILE_SEARCH}>
                Find Matches
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            data-ocid="nav-mobile-toggle"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div
          className="md:hidden border-t border-border bg-card animate-slide-up"
          data-ocid="nav-mobile-menu"
        >
          <div className="px-4 py-4 flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${isActive("/") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}
            >
              Home
            </Link>
            <Link
              to="/profiles"
              search={EMPTY_PROFILE_SEARCH}
              onClick={() => setOpen(false)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${isActive("/profiles") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}
            >
              Profiles
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${isActive("/about") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}
            >
              About Us
            </Link>
            <div className="pt-2 border-t border-border mt-1">
              <Button
                asChild
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
                data-ocid="nav-mobile-cta"
              >
                <Link
                  to="/profiles"
                  search={EMPTY_PROFILE_SEARCH}
                  onClick={() => setOpen(false)}
                >
                  Find Matches
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
