'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import {
  useAuth,
  useUser,
  initiateEmailSignIn,
  initiateEmailSignUp,
  useFirestore,
  errorEmitter,
  FirestorePermissionError,
} from '@/firebase';
import { useRouter } from 'next/navigation';
import { Leaf, Loader2, ArrowRight, Globe, Menu } from 'lucide-react';
import Link from 'next/link';
import { FirebaseError } from 'firebase/app';
import { doc, setDoc } from 'firebase/firestore';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

const signUpSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required.' }),
  lastName: z.string().min(1, { message: 'Last name is required.' }),
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters.' }),
});

const signInSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

const navLinks = [
    { href: "/dashboard", label: "Scan" },
    { href: "/search", label: "Search" },
    { href: "/assistant", label: "Assistant" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/profile", label: "Profile" },
]

const LoginHeader = () => {
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    return (
        <header className="container py-6">
            <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-inner">
                <Leaf className="h-6 w-6 text-primary" />
                </div>
                <span className="font-headline text-2xl font-bold text-foreground">
                EcoSnap
                </span>
            </Link>
            <nav className="hidden items-center space-x-6 rounded-full bg-white px-6 py-2 text-sm font-medium text-muted-foreground shadow-inner md:flex">
                {navLinks.map(link => (
                     <Link key={link.href} href={link.href} className="hover:text-foreground">{link.label}</Link>
                ))}
            </nav>
            <div className="flex items-center gap-2">
                <Button asChild variant="outline" className="rounded-full hidden sm:flex">
                    <Link href="#">Join Movement</Link>
                </Button>
                <div className="md:hidden">
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                        <Menu />
                        <span className="sr-only">Toggle Menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                        <SheetHeader className="sr-only">
                            <SheetTitle>Menu</SheetTitle>
                            <SheetDescription>Mobile navigation menu</SheetDescription>
                        </SheetHeader>
                        <div className="flex flex-col gap-4 py-8">
                        {navLinks.map(link => (
                            <SheetClose asChild key={link.href}>
                                <Link href={link.href} className="text-lg font-medium hover:text-primary">
                                    {link.label}
                                </Link>
                            </SheetClose>
                        ))}
                        </div>
                    </SheetContent>
                    </Sheet>
                </div>
            </div>
            </div>
        </header>
    );
};


const LoginFooter = () => (
  <footer className="container py-6 text-xs text-muted-foreground">
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      <p>EcoSnap Global Collective</p>
      <p className="text-center sm:text-left">&copy; {new Date().getFullYear()} BUILDING A SUSTAINABLE FUTURE, TOGETHER.</p>
      <div className="flex items-center gap-4">
        <Globe className="h-4 w-4" />
        <p>@</p>
      </div>
    </div>
  </footer>
);

export default function LoginPage() {
  const [isPending, setIsPending] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const signUpForm = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '' },
  });

  const signInForm = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleAuthError = (error: FirebaseError) => {
    let title = 'Authentication Failed';
    let description = 'An unexpected error occurred. Please try again.';

    switch (error.code) {
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        description = 'Incorrect email or password. Please try again.';
        break;
      case 'auth/email-already-in-use':
        description = 'This email address is already in use by another account.';
        break;
      case 'auth/invalid-email':
        description = 'The email address is not valid.';
        break;
      case 'auth/popup-closed-by-user':
        description = 'The sign-in pop-up was closed. Please try again.';
        break;
      case 'auth/cancelled-popup-request':
        description = 'Multiple sign-in attempts detected. Please complete the one already in progress.';
        break;
      case 'auth/unauthorized-domain':
        description = 'This domain is not authorized for Google Sign-In. Please contact support.';
        break;
      default:
        description = error.message;
        break;
    }

    toast({ variant: 'destructive', title, description });
  };

  const handleNewUserSetup = async (user: any, name?: string | null) => {
    const fullName = name || user.displayName || 'Eco Warrior';
    const avatar = user.photoURL || `https://picsum.photos/seed/${user.uid}/100`;

    const userRef = doc(firestore, 'users', user.uid);
    const userData = {
      id: user.uid,
      name: fullName,
      email: user.email,
      profileImage: avatar,
      totalScans: 0,
      totalPoints: 0,
      rank: 0,
    };
    setDoc(userRef, userData, { merge: true }).catch(async (serverError) => {
      const permissionError = new FirestorePermissionError({
        path: userRef.path,
        operation: 'create',
        requestResourceData: userData,
      });
      errorEmitter.emit('permission-error', permissionError);
    });

    const leaderboardRef = doc(firestore, 'leaderboard', user.uid);
    const leaderboardData = {
      userId: user.uid,
      username: fullName,
      points: 0,
      totalScans: 0,
      avatar: avatar,
    };
    await setDoc(leaderboardRef, leaderboardData, { merge: true }).catch(
      async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: leaderboardRef.path,
          operation: 'create',
          requestResourceData: leaderboardData,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
    );
  };

  const onSignUp = async (values: z.infer<typeof signUpSchema>) => {
    setIsPending(true);
    try {
      const userCredential = await initiateEmailSignUp(auth, values.email, values.password);
      if (userCredential.user) {
        const fullName = `${values.firstName} ${values.lastName}`.trim();
        await handleNewUserSetup(userCredential.user, fullName);
      }
    } catch (e) {
      handleAuthError(e as FirebaseError);
    } finally {
      setIsPending(false);
    }
  };

  const onSignIn = async (values: z.infer<typeof signInSchema>) => {
    setIsPending(true);
    try {
      await initiateEmailSignIn(auth, values.email, values.password);
    } catch (e) {
      handleAuthError(e as FirebaseError);
    } finally {
      setIsPending(false);
    }
  };

  const onGoogleSignIn = async () => {
    setIsPending(true);
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        const isNewUser = result.user.metadata.creationTime === result.user.metadata.lastSignInTime;
        if (isNewUser) {
            await handleNewUserSetup(result.user);
        }
    } catch (e) {
        handleAuthError(e as FirebaseError);
    } finally {
        setIsPending(false);
    }
  };


  if (isUserLoading || user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <LoginHeader />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl bg-card rounded-2xl shadow-lg overflow-hidden">
          {/* Sign In Section */}
          <div className="p-10">
            <h2 className="font-headline text-4xl font-bold text-foreground">Welcome Back</h2>
            <p className="mt-2 text-muted-foreground">Continue your journey of collective impact.</p>
            <Form {...signInForm}>
              <form onSubmit={signInForm.handleSubmit(onSignIn)} className="mt-8 space-y-6">
                <FormField
                  control={signInForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold text-xs uppercase tracking-wider">Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="hello@ecosnap.com" {...field} className="bg-secondary border-none h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signInForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold text-xs uppercase tracking-wider">Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} className="bg-secondary border-none h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2">
                        <Checkbox id="remember-me" />
                        <label htmlFor="remember-me" className="text-sm font-medium">Remember Me</label>
                   </div>
                   <Link href="#" className="text-sm font-medium text-primary hover:underline">Forgot Password?</Link>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                  {isPending ? <Loader2 className="animate-spin" /> : 'Sign In'}
                  <ArrowRight className="ml-2" />
                </Button>
                <Separator className="my-6" />
                <Button variant="outline" size="lg" className="w-full" onClick={onGoogleSignIn} disabled={isPending}>
                    {isPending ? <Loader2 className="animate-spin" /> : 'Continue with Google'}
                </Button>
              </form>
            </Form>
          </div>

          {/* Sign Up Section */}
          <div className="p-10 bg-secondary/50 border-l">
             <h2 className="font-headline text-4xl font-bold text-foreground">New Here?</h2>
            <p className="mt-2 text-muted-foreground">Join 450,000+ conscious consumers worldwide.</p>
             <Form {...signUpForm}>
              <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="mt-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                    control={signUpForm.control}
                    name="firstName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="font-semibold text-xs uppercase tracking-wider">First Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Jane" {...field} className="bg-white border-none h-12"/>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={signUpForm.control}
                    name="lastName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="font-semibold text-xs uppercase tracking-wider">Last Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Doe" {...field} className="bg-white border-none h-12" />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                 <FormField
                  control={signUpForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold text-xs uppercase tracking-wider">Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="jane.doe@ecosnap.com" {...field} className="bg-white border-none h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold text-xs uppercase tracking-wider">Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="Create strong password" {...field} className="bg-white border-none h-12"/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <p className="text-xs text-muted-foreground text-center">
                    By creating an account, you agree to our{' '}
                    <Link href="#" className="underline">Terms</Link> and{' '}
                    <Link href="#" className="underline">Impact Guidelines</Link>.
                </p>
                <Button type="submit" variant="outline" size="lg" className="w-full bg-white" disabled={isPending}>
                  {isPending ? <Loader2 className="animate-spin" /> : 'Create Account'}
                  <ArrowRight className="ml-2" />
                </Button>
                <Separator className="my-6" />
                <Button variant="outline" size="lg" className="w-full bg-white" onClick={onGoogleSignIn} disabled={isPending}>
                    {isPending ? <Loader2 className="animate-spin" /> : 'Continue with Google'}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </main>
      <LoginFooter />
    </div>
  );
}
