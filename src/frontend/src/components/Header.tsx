import { Link, useNavigate } from '@tanstack/react-router';
import { Film } from 'lucide-react';
import SearchBar from './SearchBar';
import LoginButton from './LoginButton';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function Header() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const isAuthenticated = !!identity;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-accent-vibrant to-accent-electric rounded-lg flex items-center justify-center">
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-accent-vibrant to-accent-electric bg-clip-text text-transparent">
              StreamHub
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-foreground/80 hover:text-foreground transition-colors font-medium"
            >
              Home
            </Link>
            {isAuthenticated && (
              <Link
                to="/watchlist"
                className="text-foreground/80 hover:text-foreground transition-colors font-medium"
              >
                My Watchlist
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <SearchBar />
            <LoginButton />
          </div>
        </div>
      </div>
    </header>
  );
}
