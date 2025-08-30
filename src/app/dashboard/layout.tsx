'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { isAdmin } from '@/lib/admins';
import {
  Bot,
  FileDown,
  LayoutGrid,
  Newspaper,
  Radar,
  ShieldCheck,
  Sparkles,
  Theater,
  Search,
  Settings,
  User as UserIcon,
  LogOut,
  Music,
  Users,
  Shield,
  Loader2,
  ChevronDown,
  SlidersHorizontal,
  Megaphone,
  BookUser,
  HeartPulse,
  CreditCard,
  History,
  ToggleRight,
  Gavel,
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  useSidebar,
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutGrid, label: 'Studio' },
  { href: '/dashboard/my-tracks', icon: Music, label: 'My Tracks' },
  { href: '/dashboard/ai-feed', icon: Bot, label: 'AI Feed' },
  { href: '/dashboard/community', icon: Users, label: 'Community' },
  { href: '/dashboard/gig-radar', icon: Radar, label: 'Gig Radar' },
  { href: '/dashboard/stage-plots', label: 'Stage Plots', icon: Theater },
  { href: '/dashboard/epk-export', icon: FileDown, label: 'EPK Export' },
  { href: '/dashboard/news', icon: Newspaper, label: 'News Rail' },
];

const adminNavItems = [
  { href: '/dashboard/admin/users', icon: BookUser, label: 'Users & Verification' },
  { href: '/dashboard/admin/ai-control', icon: Bot, label: 'AI Control Center' },
  { href: '/dashboard/admin/feed-console', icon: SlidersHorizontal, label: 'Feed Console' },
  { href: '/dashboard/admin/moderation', icon: Gavel, label: 'Moderation' },
  { href: '/dashboard/admin/content-ops', icon: Megaphone, label: 'Content Ops' },
  { href: '/dashboard/admin/feature-flags', icon: ToggleRight, label: 'Feature Flags' },
  { href: '/dashboard/admin/system-health', icon: HeartPulse, label: 'System Health' },
  { href: '/dashboard/admin/billing', icon: CreditCard, label: 'Access & Billing' },
  { href: '/dashboard/admin/audit-log', icon: History, label: 'Audit Log' },
];

type AuthState = {
  status: 'loading' | 'unauthenticated' | 'pending-verification' | 'authenticated';
  user: User | null;
};

const AuthContext = createContext<AuthState>({ status: 'loading', user: null });

export const useAuth = () => useContext(AuthContext);

function DashboardApp({ children }: { children: React.ReactNode }) {
  const { state, toggleSidebar } = useSidebar();
  const { user } = useAuth();
  const [isUserAdmin, setIsUserAdmin] = useState(false);
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

  useEffect(() => {
    if (user && user.email) {
      setIsUserAdmin(isAdmin(user.email));
    }
  }, [user]);

  const handleLogout = () => {
    auth.signOut();
  };

  const isCurrentPage = (href: string) => {
    // Exact match for dashboard, otherwise startsWith
    if (href === '/dashboard') return pathname === href;
    return pathname.startsWith(href);
  };
  
  const isCollapsibleTriggerActive = (basePath: string) => {
    return pathname.startsWith(basePath);
  }

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <div className="flex w-full items-center justify-between">
            <Logo />
            {state === 'expanded' && (
              <SidebarTrigger onClick={toggleSidebar} className="hidden md:flex" />
            )}
          </div>
        </SidebarHeader>
        <SidebarContent>
          <ScrollArea className="h-full">
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    variant="ghost"
                    tooltip={{
                      children: item.label,
                      className:
                        'bg-sidebar-accent text-sidebar-accent-foreground',
                    }}
                    isActive={isCurrentPage(item.href)}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {isUserAdmin && (
                <Collapsible defaultOpen={isAdminPage}>
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        variant="ghost"
                        className="w-full justify-between"
                        tooltip={{
                          children: 'Admin Panel',
                          className:
                            'bg-sidebar-accent text-sidebar-accent-foreground',
                        }}
                        isActive={isCollapsibleTriggerActive('/dashboard/admin')}
                      >
                        <div className="flex items-center gap-2">
                          <Shield />
                          <span>Admin Panel</span>
                        </div>
                        <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform duration-200", isAdminPage && "rotate-180")} />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                  </SidebarMenuItem>
                  <CollapsibleContent>
                    <SidebarMenu className="ml-4">
                      {adminNavItems.map((item) => (
                        <SidebarMenuItem key={item.label}>
                          <SidebarMenuButton
                            asChild
                            variant="ghost"
                            size="sm"
                            tooltip={{
                              children: item.label,
                              className:
                                'bg-sidebar-accent text-sidebar-accent-foreground',
                            }}
                            isActive={isCurrentPage(item.href)}
                          >
                            <Link
                              href={item.href}
                              className="w-full justify-start"
                            >
                              <item.icon className="h-4 w-4" />
                              <span>{item.label}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </CollapsibleContent>
                </Collapsible>
              )}
            </SidebarMenu>
          </ScrollArea>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                variant="ghost"
                tooltip={{
                  children: 'Reactions',
                  className: 'bg-sidebar-accent text-sidebar-accent-foreground',
                }}
              >
                <Link href="#">
                  <Sparkles />
                  <span>Reactions</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                variant="ghost"
                tooltip={{
                  children: 'Security',
                  className: 'bg-sidebar-accent text-sidebar-accent-foreground',
                }}
              >
                <Link href="#">
                  <ShieldCheck />
                  <span>Security</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                variant="ghost"
                tooltip={{
                  children: 'Settings',
                  className: 'bg-sidebar-accent text-sidebar-accent-foreground',
                }}
              >
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full bg-background pl-8 md:w-[200px] lg:w-[336px]"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="overflow-hidden rounded-full"
              >
                <UserIcon className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <div className="flex-1 overflow-auto">
          <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            {children}
          </main>
        </div>
      </SidebarInset>
    </>
  );
}

function VerificationPendingModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const handleClose = async () => {
    onOpenChange(false);
    await auth.signOut();
    router.push('/');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={handleClose}
      >
        <DialogHeader>
          <DialogTitle>Verification Pending</DialogTitle>
          <DialogDescription>
            Your artist profile is currently under review. Our team will notify
            you once the verification is complete.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={handleClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authState, setAuthState] = useState<AuthState>({
    status: 'loading',
    user: null,
  });
  const [isPendingModalOpen, setIsPendingModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const docRef = doc(db, 'verificationRequests', user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.status === 'Approved') {
              setAuthState({ status: 'authenticated', user });
            } else if (data.status === 'Pending') {
              setAuthState({ status: 'pending-verification', user });
            } else {
              // Rejected or other statuses
              setAuthState({ status: 'unauthenticated', user: null }); // Treat as unauthenticated
              await auth.signOut(); // Ensure they are signed out before redirecting
              router.push('/');
            }
          } else {
            // No verification request yet, could be a new signup
             setAuthState({ status: 'authenticated', user }); // Assume authenticated for now
          }
        } catch (error) {
          console.error('Error checking verification status:', error);
          setAuthState({ status: 'unauthenticated', user: null });
          await auth.signOut();
          router.push('/'); // Redirect to landing on error
        }
      } else {
        setAuthState({ status: 'unauthenticated', user: null });
      }
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  // Handle redirection and modal logic based on authState
  useEffect(() => {
    const isAuthPage = pathname === '/' || pathname === '/login';

    if (authState.status === 'loading') return;

    if (authState.status === 'authenticated' && isAuthPage) {
      router.push('/dashboard');
    } else if (
      authState.status === 'unauthenticated' &&
      !isAuthPage
    ) {
      router.push('/');
    } else if (authState.status === 'pending-verification') {
      setIsPendingModalOpen(true);
    }
  }, [authState.status, pathname, router]);

  if (authState.status === 'loading') {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (authState.status === 'pending-verification') {
    return (
      <>
        <VerificationPendingModal
          open={isPendingModalOpen}
          onOpenChange={setIsPendingModalOpen}
        />
        <div className="flex h-screen w-full items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </>
    );
  }

  const isAppPage = pathname.startsWith('/dashboard');

  return (
    <AuthContext.Provider value={authState}>
      {isAppPage ? (
        <SidebarProvider>
          <DashboardApp>{children}</DashboardApp>
        </SidebarProvider>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
