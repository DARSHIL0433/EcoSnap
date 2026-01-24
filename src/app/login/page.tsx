'use client';

import { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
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
import { useToast } from '@/hooks/use-toast';
import {
  useAuth,
  useUser,
  initiateEmailSignIn,
  initiateEmailSignUp,
  initiateAnonymousSignIn,
  useFirestore,
  errorEmitter,
  FirestorePermissionError,
} from '@/firebase';
import { useRouter } from 'next/navigation';
import { Leaf } from 'lucide-react';
import Link from 'next/link';
import { FirebaseError } from 'firebase/app';
import { doc, setDoc } from 'firebase/firestore';

const signUpSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters.' }),
});

const signInSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 mb-8">
      <Leaf className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl font-bold text-primary">
        EcoSnap
      </span>
    </Link>
  );
}

export default function LoginPage() {
  const [isPending, setIsPending] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const signUpForm = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: '', password: '' },
  });

  const signInForm = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleAuthError = (error: FirebaseError) => {
    let title = 'Authentication Failed';
    let description = 'An unexpected error occurred. Please try again.';
    
    switch (error.code) {
      case 'auth/user-not-found':
        description = 'No account found with this email address.';
        break;
      case 'auth/wrong-password':
        description = 'Incorrect password. Please try again.';
        break;
      case 'auth/email-already-in-use':
        description = 'This email address is already in use by another account.';
        break;
      case 'auth/invalid-email':
        description = 'The email address is not valid.';
        break;
      case 'auth/invalid-credential':
        description = 'The email or password you entered is incorrect.';
        break;
      default:
        description = error.message;
        break;
    }

    toast({
      variant: 'destructive',
      title,
      description,
    });
  };

  const onSignUp = async (values: z.infer<typeof signUpSchema>) => {
    setIsPending(true);
    try {
      const userCredential = await initiateEmailSignUp(auth, values.email, values.password);
      if (userCredential.user) {
        const user = userCredential.user;
        const username = user.email?.split('@')[0] || `user_${user.uid.substring(0, 5)}`;
        const avatar = `https://picsum.photos/seed/${user.uid}/100`;

        // Create user profile
        const userRef = doc(firestore, 'users', user.uid);
        const userData = {
          id: user.uid,
          name: username,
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


        // Create leaderboard entry
        const leaderboardRef = doc(firestore, 'leaderboard', user.uid);
        const leaderboardData = {
          userId: user.uid,
          username: username,
          points: 0,
          totalScans: 0,
          avatar: avatar,
        };
        setDoc(leaderboardRef, leaderboardData, { merge: true }).catch(async (serverError) => {
          const permissionError = new FirestorePermissionError({
            path: leaderboardRef.path,
            operation: 'create',
            requestResourceData: leaderboardData,
          });
          errorEmitter.emit('permission-error', permissionError);
        });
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

  const onAnonymousSignIn = async () => {
    setIsPending(true);
    try {
      await initiateAnonymousSignIn(auth);
    } catch (e) {
      handleAuthError(e as FirebaseError);
    } finally {
      setIsPending(false);
    }
  };
  
  if (isUserLoading || user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Leaf className="h-12 w-12 text-primary animate-spin" />
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <Logo />
      <Tabs defaultValue="sign-in" className="w-full max-w-sm">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="sign-in">Sign In</TabsTrigger>
          <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="sign-in">
          <Card>
            <CardHeader>
              <CardTitle>Welcome Back</CardTitle>
              <CardDescription>
                Sign in to continue your eco-journey.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormProvider {...signInForm}>
                <Form {...signInForm}>
                  <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-4">
                    <FormField
                      control={signInForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="name@example.com" {...field} />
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
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input type="password" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={isPending}>
                      {isPending ? 'Signing In...' : 'Sign In'}
                    </Button>
                  </form>
                </Form>
              </FormProvider>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="sign-up">
          <Card>
            <CardHeader>
              <CardTitle>Create Account</CardTitle>
              <CardDescription>
                Join the community of eco-conscious consumers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormProvider {...signUpForm}>
                <Form {...signUpForm}>
                  <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="space-y-4">
                    <FormField
                      control={signUpForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="name@example.com" {...field} />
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
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input type="password" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={isPending}>
                      {isPending ? 'Creating Account...' : 'Sign Up'}
                    </Button>
                  </form>
                </Form>
              </FormProvider>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <div className="mt-4 w-full max-w-sm">
        <Button variant="outline" className="w-full" onClick={onAnonymousSignIn} disabled={isPending}>
          {isPending ? '...' : 'Continue as Guest'}
        </Button>
      </div>
    </div>
  );
}
