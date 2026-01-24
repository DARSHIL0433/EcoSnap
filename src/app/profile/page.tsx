import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Leaf, Award, Scan } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
       <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          My Profile
        </h1>
        <p className="text-muted-foreground">
          Track your progress and eco-journey.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="flex flex-col items-center p-6 text-center">
              <Avatar className="h-24 w-24 border-4 border-primary">
                <AvatarImage src="https://picsum.photos/seed/user-avatar/100" />
                <AvatarFallback>EW</AvatarFallback>
              </Avatar>
              <h2 className="mt-4 font-headline text-2xl font-bold">Eco Warrior</h2>
              <p className="text-muted-foreground">eco.warrior@email.com</p>
              <Button variant="outline" className="mt-4">Edit Profile</Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Points</CardTitle>
                <Leaf className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">10,450</div>
                <p className="text-xs text-muted-foreground">Rank: #12</p>
              </CardContent>
            </Card>
             <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
                <Scan className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">234</div>
                <p className="text-xs text-muted-foreground">+20 this month</p>
              </CardContent>
            </Card>
             <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Achievements</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5</div>
                <p className="text-xs text-muted-foreground">New badge unlocked!</p>
              </CardContent>
            </Card>
          </div>
           <Card>
            <CardHeader>
                <CardTitle>My Achievements</CardTitle>
                <CardDescription>Badges you've earned on your journey.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
                <Badge variant="outline" className="flex items-center gap-2 p-2 text-lg border-2 border-green-500 text-green-500">
                    <Leaf /> Green Beginner
                </Badge>
                <Badge variant="outline" className="flex items-center gap-2 p-2 text-lg border-2 border-teal-500 text-teal-500">
                    <Award /> Eco Warrior
                </Badge>
                <Badge variant="outline" className="flex items-center gap-2 p-2 text-lg opacity-50">
                    <Award /> Planet Hero
                </Badge>
            </CardContent>
           </Card>
          <Card>
            <CardHeader>
                <CardTitle>Scan History</CardTitle>
                <CardDescription>Your recent product scans.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-semibold">Plastic Water Bottle</p>
                        <p className="text-sm text-muted-foreground">Scanned on July 24, 2024</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-red-500">Eco Score: 25</p>
                        <p className="text-sm text-muted-foreground">+10 points</p>
                    </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-semibold">Organic Cotton T-Shirt</p>
                        <p className="text-sm text-muted-foreground">Scanned on July 23, 2024</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-green-500">Eco Score: 85</p>
                        <p className="text-sm text-muted-foreground">+10 points</p>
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
