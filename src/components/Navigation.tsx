import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap, Menu, X, User } from "lucide-react";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-brand-secondary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SkillSprint</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/') ? 'text-primary' : 'text-foreground-secondary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/dashboard') ? 'text-primary' : 'text-foreground-secondary'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/history"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/history') ? 'text-primary' : 'text-foreground-secondary'
              }`}
            >
              History
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/auth">Sign Out</Link>
            </Button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-brand-secondary flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground-secondary hover:text-foreground transition-colors"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                  isActive('/') ? 'text-primary' : 'text-foreground-secondary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/dashboard"
                className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                  isActive('/dashboard') ? 'text-primary' : 'text-foreground-secondary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/history"
                className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                  isActive('/history') ? 'text-primary' : 'text-foreground-secondary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                History
              </Link>
              <div className="flex flex-col space-y-2 px-4 pt-2">
                <Button variant="ghost" size="sm" className="justify-start" asChild>
                  <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                    Sign Out
                  </Link>
                </Button>
                <div className="flex items-center px-3 py-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-brand-secondary flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="ml-2 text-sm text-foreground-secondary">User</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};