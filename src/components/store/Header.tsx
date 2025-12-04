
'use client';

import { ShoppingCart, User, Wrench, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/components/auth/AuthProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';

interface HeaderProps {
  onCartClick: () => void;
  onRepairClick: () => void;
}

export function Header({ onCartClick, onRepairClick }: HeaderProps) {
  const { getCartCount } = useCart();
  const { user, logout } = useAuth();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-semibold tracking-tight">TechStore</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="text-sm font-medium hover:text-foreground/80 transition-colors">
            Inicio
          </Link>
          <Link href="/catalog" className="text-sm font-medium hover:text-foreground/80 transition-colors">
            Productos
          </Link>
          <button
            onClick={onRepairClick}
            className="text-sm font-medium hover:text-foreground/80 transition-colors"
          >
            Servicio técnico
          </button>
          {user?.isAdmin && (
            <Link href="/admin" className="text-sm font-medium hover:text-foreground/80 transition-colors">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onRepairClick}
            className="md:hidden"
          >
            <Wrench className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onCartClick}
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-xs text-background font-medium">
                {cartCount}
              </span>
            )}
          </Button>

          {user ? (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="hidden sm:flex"
              >
                Salir
              </Button>
            </div>
          ) : (
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Ingresar
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
