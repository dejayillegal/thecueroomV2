
'use client';

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Dialog, DialogContent, DialogOverlay, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  signInWithPopup,
  GoogleAuthProvider,
  OAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Apple, Instagram, Loader2, ArrowRight } from "lucide-react";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width="1em"
      height="1em"
      {...props}
    >
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.804 12.12C34.553 8.249 29.658 6 24 6C12.955 6 4 14.955 4 26s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l4.843-4.843A19.937 19.937 0 0 0 24 6C18.441 6 13.441 8.445 9.882 12.12L6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 46c5.952 0 11.21-1.973 15.005-5.222l-6.28-4.886A11.943 11.943 0 0 1 24 38c-5.223 0-9.657-3.341-11.303-8H6.306C9.091 39.462 15.986 46 24 46z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a12.039 12.039 0 0 1-1.649 4.657l6.28 4.886A20.033 20.033 0 0 0 44 26c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

const AuthModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState<null | 'google' | 'email'>(null);
  const [authView, setAuthView] = useState<'signin' | 'signup' | 'forgot_password'>('signin');

  const handleSuccess = () => {
    onClose();
  };

  const handleError = (error: any, provider: string) => {
    console.error(`${provider} sign-in error:`, error);
    let title = 'Authentication Failed';
    let description = error.message || `Could not sign in with ${provider}. Please try again.`;

    if (error.code === 'auth/configuration-not-found') {
        title = 'Configuration Error';
        description = `The ${provider} sign-in provider is not enabled. Please enable it in the Firebase console.`;
    } else if (error.code === 'auth/unauthorized-domain') {
        title = 'Domain Not Authorized';
        description = `This domain is not authorized for authentication. Go to the Firebase Console > Authentication > Settings > Authorized domains and add the domain: ${window.location.hostname}`;
    }

    toast({
      title,
      description,
      variant: 'destructive',
    });
  };
  
  const handleSSOSignIn = async (ssoProvider: 'google') => {
    setIsLoading(ssoProvider);
    try {
      let provider;
      if (ssoProvider === 'google') {
        provider = new GoogleAuthProvider();
      } else {
        // Should not happen
        return;
      }
      await signInWithPopup(auth, provider);
      handleSuccess();
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        // Silently ignore this error as it's an expected user action
        return;
      }
      handleError(error, ssoProvider);
    } finally {
      setIsLoading(null);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        toast({ title: "Email and password are required", variant: "destructive" });
        return;
    }
    setIsLoading('email');
    try {
      if (authView === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      handleSuccess();
    } catch (error: any) {
        handleError(error, `email ${authView}`);
    } finally {
        setIsLoading(null);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({ title: "Please enter your email address.", variant: "destructive" });
      return;
    }
    setIsLoading('email');
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Password Reset Email Sent",
        description: "Check your inbox for a link to reset your password.",
      });
      setAuthView('signin');
    } catch (error) {
      handleError(error, "password reset");
    } finally {
      setIsLoading(null);
    }
  }

  const getTitle = () => {
    switch (authView) {
      case 'signin': return 'Sign In to TheCueRoom';
      case 'signup': return 'Create your Account';
      case 'forgot_password': return 'Reset Your Password';
    }
  }

  const getDescription = () => {
    switch(authView) {
      case 'signin': return 'Welcome back! Please sign in to continue.';
      case 'signup': return 'Join the community to get started.';
      case 'forgot_password': return 'Enter your email to receive a password reset link.';
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogOverlay className="bg-black/50 backdrop-blur-lg" />
        <DialogContent className="sm:max-w-md bg-card/80 border-white/20">
            <DialogHeader>
            <DialogTitle className="text-center text-2xl">{getTitle()}</DialogTitle>
            <DialogDescription className="text-center">
                {getDescription()}
            </DialogDescription>
            </DialogHeader>

            { authView === 'forgot_password' ? (
                <form onSubmit={handlePasswordReset} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email-reset">Email</Label>
                        <Input id="email-reset" type="email" placeholder="artist@email.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!!isLoading} />
                    </div>
                    <Button type="submit" className="w-full" disabled={!!isLoading}>
                        {isLoading === 'email' && <Loader2 className="animate-spin mr-2" />}
                        Send Reset Link
                    </Button>
                     <div className="text-center text-sm">
                        <span className="text-muted-foreground cursor-pointer hover:underline" onClick={() => setAuthView('signin')}>
                            Back to Sign In
                        </span>
                    </div>
                </form>
            ) : (
            <>
                <div className="flex flex-col space-y-3">
                <Button variant="outline" onClick={() => handleSSOSignIn('google')} disabled={!!isLoading}>
                    {isLoading === 'google' ? <Loader2 className="animate-spin" /> : <GoogleIcon className="mr-2 h-5 w-5" />}
                    Continue with Google
                </Button>
                
                <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card/80 px-2 text-muted-foreground">
                        Or continue with
                    </span>
                    </div>
                </div>
                
                <form onSubmit={handleEmailAuth} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="artist@email.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!!isLoading} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={!!isLoading} />
                    </div>
                    <Button type="submit" className="w-full" disabled={!!isLoading}>
                        {isLoading === 'email' && <Loader2 className="animate-spin mr-2" />}
                        {authView === 'signin' ? 'Sign In' : 'Sign Up'}
                    </Button>
                </form>
                </div>
                <div className="text-center text-sm">
                    {authView === 'signin' ? (
                        <>
                            <span className="text-muted-foreground">Don't have an account? </span>
                            <span className="text-primary cursor-pointer hover:underline" onClick={() => setAuthView('signup')}>
                                Sign Up
                            </span>
                            <span className="text-muted-foreground mx-2">|</span>
                            <span className="text-primary cursor-pointer hover:underline" onClick={() => setAuthView('forgot_password')}>
                                Trouble logging in?
                            </span>
                        </>
                    ) : (
                         <>
                            <span className="text-muted-foreground">Already have an account? </span>
                            <span className="text-primary cursor-pointer hover:underline" onClick={() => setAuthView('signin')}>
                                Sign In
                            </span>
                        </>
                    )}
                </div>
                <p className="px-8 text-center text-sm text-muted-foreground">
                By continuing, you agree to our <Link href="/terms" className="underline hover:text-primary">Terms of Service</Link> and <Link href="/privacy" className="underline hover:text-primary">Privacy Policy</Link>.
                </p>
            </>
            )}
        </DialogContent>
    </Dialog>
  );
}


export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  const openAuthModal = () => setAuthModalOpen(true);
  const closeAuthModal = () => setAuthModalOpen(false);

  return (
    <div className="relative flex flex-col min-h-screen bg-background text-foreground">
      {/* Ambient gradient (neon lime + accent) */}
      <div aria-hidden className="neon-ambient" />
      
      <header className="sticky top-0 z-10 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
          </Link>
          <Button onClick={openAuthModal}>
            Login <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="relative z-10 py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-foreground">Product</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Overview</Link></li>
                <li><Link href="#" className="hover:text-primary">Features</Link></li>
                <li><Link href="#" className="hover:text-primary">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground">Community</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Feed</Link></li>
                <li><Link href="#" className="hover:text-primary">Gig Radar</Link></li>
                <li><Link href="#" className="hover:text-primary">Playlists</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground">Legal</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link href="/terms" className="hover:text-primary">Terms</Link></li>
                <li><Link href="/privacy" className="hover:text-primary">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground">Social</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Instagram</Link></li>
                <li><Link href="#" className="hover:text-primary">SoundCloud</Link></li>
                <li><Link href="#" className="hover:text-primary">YouTube</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">© TheCueRoom. Built for serious techno & house artists.</p>
          </div>
        </div>
      </footer>
      <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />
    </div>
  )
}
