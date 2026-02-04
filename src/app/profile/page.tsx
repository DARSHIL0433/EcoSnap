'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  useDoc,
  useUser,
  useFirestore,
  useAuth,
  useMemoFirebase,
  errorEmitter,
  FirestorePermissionError,
} from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Leaf, Award, Scan, Edit, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  profileImage: string;
  totalScans: number;
  totalPoints: number;
  rank: number;
}

const profileFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  profileImageFile: z
    .instanceof(File)
    .optional()
    .refine(
      (file) => !file || file.size <= 1 * 1024 * 1024, // 1MB max
      `Max file size is 1MB.`
    ),
});

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );

  const { data: userProfile, isLoading: isProfileLoading } =
    useDoc<UserProfile>(userDocRef);

  const form = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: '',
      profileImageFile: undefined,
    },
  });

  useEffect(() => {
    if (userProfile) {
      form.reset({
        name: userProfile.name,
      });
    }
  }, [userProfile, form]);

  const isLoading = isUserLoading || isProfileLoading;

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name[0];
  };

  const onSubmit = async (values: z.infer<typeof profileFormSchema>) => {
    if (!user || !firestore || !userProfile) return;
    setIsUpdating(true);

    const newName = values.name;
    let newImage = userProfile.profileImage;

    try {
      if (values.profileImageFile) {
        newImage = await toBase64(values.profileImageFile);
      }

      await updateProfile(user, {
        displayName: newName,
        photoURL: newImage,
      });

      const userRef = doc(firestore, 'users', user.uid);
      const userUpdateData = {
        name: newName,
        profileImage: newImage,
      };
      updateDoc(userRef, userUpdateData).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: userUpdateData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });

      const leaderboardRef = doc(firestore, 'leaderboard', user.uid);
      const leaderboardUpdateData = {
        username: newName,
        avatar: newImage,
      };
      updateDoc(leaderboardRef, leaderboardUpdateData).catch(
        async (serverError) => {
          const permissionError = new FirestorePermissionError({
            path: leaderboardRef.path,
            operation: 'update',
            requestResourceData: leaderboardUpdateData,
          });
          errorEmitter.emit('permission-error', permissionError);
        }
      );

      toast({
        title: 'Profile Updated',
        description: 'Your profile has been successfully updated.',
      });
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update your profile. Please try again.',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 opacity-0 animate-fade-in-up">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          My Profile
        </h1>
        <p className="text-lg text-muted-foreground">
          Track your progress and eco-journey.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="lg:col-span-1">
          <Card className="glass-card">
            <CardContent className="relative flex flex-col items-center p-6 text-center">
              {isLoading ? (
                <>
                  <Skeleton className="h-32 w-32 rounded-full border-4 border-primary" />
                  <Skeleton className="mt-4 h-7 w-32" />
                  <Skeleton className="mt-2 h-4 w-40" />
                </>
              ) : userProfile ? (
                <>
                  <Dialog
                    open={isEditModalOpen}
                    onOpenChange={setIsEditModalOpen}
                  >
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] glass-card">
                      <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                        <DialogDescription>
                          Make changes to your profile here. Click save when
                          you're done.
                        </DialogDescription>
                      </DialogHeader>
                      <Form {...form}>
                        <form
                          onSubmit={form.handleSubmit(onSubmit)}
                          className="space-y-4 py-4"
                        >
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Your name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="profileImageFile"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Profile Image</FormLabel>
                                <FormControl>
                                  <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.files ? e.target.files[0] : undefined
                                      )
                                    }
                                  />
                                </FormControl>
                                <FormDescription>
                                  Upload a new profile picture. Max 1MB.
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <DialogFooter>
                            <Button type="submit" disabled={isUpdating} className='button-glow'>
                              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                              {isUpdating ? 'Saving...' : 'Save Changes'}
                            </Button>
                          </DialogFooter>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                  <Avatar className="h-32 w-32 border-4 border-primary">
                    <AvatarImage src={userProfile.profileImage} alt={userProfile.name} />
                    <AvatarFallback className="text-4xl">
                      {getInitials(userProfile.name)}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="mt-4 font-headline text-3xl font-bold">
                    {userProfile.name}
                  </h2>
                  <p className="text-muted-foreground">{userProfile.email}</p>
                </>
              ) : (
                <p>No profile data found.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Points
                </CardTitle>
                <Leaf className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <>
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="mt-2 h-4 w-16" />
                  </>
                ) : (
                  <>
                    <div className="text-3xl font-bold">
                      {userProfile?.totalPoints.toLocaleString() || 0}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Rank: #{userProfile?.rank || 'N/A'}
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Scans
                </CardTitle>
                <Scan className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <Skeleton className="h-8 w-16" />
                ) : (
                  <div className="text-3xl font-bold">
                    {userProfile?.totalScans || 0}
                  </div>
                )}
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Achievements
                </CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">5</div>
                <p className="text-xs text-muted-foreground">
                  New badge unlocked!
                </p>
              </CardContent>
            </Card>
          </div>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>My Achievements</CardTitle>
              <CardDescription>
                Badges you've earned on your journey.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Badge
                className="flex items-center gap-2 p-2 px-4 text-base border-2 border-green-400/50 text-green-400 bg-green-400/10"
              >
                <Leaf /> Green Beginner
              </Badge>
              <Badge
                className="flex items-center gap-2 p-2 px-4 text-base border-2 border-teal-400/50 text-teal-400 bg-teal-400/10"
              >
                <Award /> Eco Warrior
              </Badge>
              <Badge
                variant="secondary"
                className="flex items-center gap-2 p-2 px-4 text-base opacity-50"
              >
                <Award /> Planet Hero
              </Badge>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Scan History</CardTitle>
              <CardDescription>Your recent product scans.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Plastic Water Bottle</p>
                    <p className="text-sm text-muted-foreground">
                      Scanned on July 24, 2024
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-500">Eco Score: 25</p>
                    <p className="text-sm text-muted-foreground">+12 points</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Organic Cotton T-Shirt</p>
                    <p className="text-sm text-muted-foreground">
                      Scanned on July 23, 2024
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-400">Eco Score: 85</p>
                    <p className="text-sm text-muted-foreground">+18 points</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
