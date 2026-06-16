'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

function Logo() {
  return (
    <img
      src="/logo-orange.png"
      alt="Abricot"
      className="h-4 w-auto"
    />
  );
}

function NavItem({
  href,
  label,
  icon,
  isActive,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-2 px-6 py-4 rounded-[6px] text-sm font-medium transition-all',
        isActive
          ? 'bg-black text-white'
          : 'text-[#D3590B] hover:bg-orange-50'
      )}
    >
      {icon}
      {label}
    </Link>
  );
}

function UserAvatar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isProfilePage = pathname === "/profile";

  const menuRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(
          event.target as Node
        )
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      'mousedown',
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      );
    };
  }, []);

  const initials = user?.name
    ? user.name.charAt(0).toUpperCase()
    : 'A';

  return (
    <div
      className="relative"
      ref={menuRef}
    >
      <button
        onClick={() =>
          setOpen(!open)
        }
        className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm transition-all duration-300",
          open || isProfilePage
            ? "bg-[#D3590B] text-white"
            : "bg-[#FFE8D9] text-black"
        )}
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-sm font-medium text-foreground">
              {user?.name}
            </p>

            <p className="text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>

          <Link
            href="/profile"
            onClick={() =>
              setOpen(false)
            }
            className="block px-4 py-3 text-sm hover:bg-muted transition-colors"
          >
            👤 Mon profil
          </Link>

          <button
            onClick={() => {
              logout();
              router.push('/login');
            }}
            className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-muted"
          >
            🚪 Déconnexion
          </button>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const pathname =
    usePathname();

  const navItems = [
    {
      href: '/dashboard',
      label: 'Tableau de bord',
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <rect
            x="1"
            y="1"
            width="6"
            height="6"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="9"
            y="1"
            width="6"
            height="6"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="1"
            y="9"
            width="6"
            height="6"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="9"
            y="9"
            width="6"
            height="6"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
    {
      href: '/projects',
      label: 'Projets',
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M2 4C2 2.89543 2.89543 2 4 2H6L8 4H12C13.1046 4 14 4.89543 14 6V12C14 13.1046 13.1046 14 12 14H4C2.89543 14 2 13.1046 2 12V4Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
  ];

  return (
    <header className="h-16 border-b border-border bg-card flex items-center px-6">
  
    {/* Gauche */}
    <div className="flex-1">
      <Logo />
    </div>

    {/* Centre */}
    <nav className="flex items-center gap-2">
      {navItems.map((item) => (
        <NavItem
          key={item.href}
          href={item.href}
          label={item.label}
          icon={item.icon}
          isActive={
            pathname === item.href ||
            pathname.startsWith(item.href + "/")
          }
        />
      ))}
    </nav>

    {/* Droite */}
    <div className="flex-1 flex justify-end">
      <UserAvatar />
    </div>

  </header>
  );
}

export function Footer() {
  return (
    <footer className="h-12 border-t border-border bg-card flex items-center justify-between px-6">
      <img
      src="/logo-noir.png"
      alt="Abricot"
      className="h-2 w-auto"
    />
      <span className="text-sm text-muted-foreground">
        Abricot 2025
      </span>
    </footer>
  );
}