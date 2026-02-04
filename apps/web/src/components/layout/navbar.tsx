'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Briefcase, MessageSquare, User } from 'lucide-react';

export function Navbar() {
    const pathname = usePathname();

    if (pathname.startsWith('/auth') || pathname.startsWith('/onboarding')) {
        return null;
    }

    const links = [
        { href: '/agent', label: 'Agent', icon: MessageSquare },
        { href: '/jobs', label: 'Jobs', icon: Briefcase },
        { href: '/applications', label: 'Applications', icon: User },
    ];

    return (
        <nav className="border-b bg-white dark:bg-zinc-900 sticky top-0 z-10">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="font-bold text-xl flex items-center">
                    <div className="h-6 w-6 bg-indigo-600 rounded mr-2" />
                    WerkMatch
                </Link>

                <div className="flex items-center space-x-1 md:space-x-4">
                    {links.map(link => {
                        const Icon = link.icon;
                        const isActive = pathname.startsWith(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-indigo-50 text-indigo-600 dark:bg-zinc-800 dark:text-indigo-400"
                                        : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-zinc-800"
                                )}
                            >
                                <Icon className="h-4 w-4 md:mr-2" />
                                <span className="hidden md:inline">{link.label}</span>
                            </Link>
                        )
                    })}
                </div>

                <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="/auth/login">Sign Out</Link>
                    </Button>
                    <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-zinc-700 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Felix`} alt="Avatar" />
                    </div>
                </div>
            </div>
        </nav>
    );
}
