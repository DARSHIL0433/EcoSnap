import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Medal } from "lucide-react";

const leaderboardData = [
  { rank: 1, user: "EcoHero", points: 5000, scans: 150, avatar: "https://picsum.photos/seed/user1/40" },
  { rank: 2, user: "GreenThumb", points: 4800, scans: 140, avatar: "https://picsum.photos/seed/user2/40" },
  { rank: 3, user: "PlanetSaver", points: 4500, scans: 130, avatar: "https://picsum.photos/seed/user3/40" },
  { rank: 4, user: "SustainQueen", points: 4200, scans: 120, avatar: "https://picsum.photos/seed/user4/40" },
  { rank: 5, user: "RecycleKing", points: 3900, scans: 110, avatar: "https://picsum.photos/seed/user5/40" },
];

const getRankIcon = (rank: number) => {
    if (rank === 1) return <Medal className="text-yellow-500" />;
    if (rank === 2) return <Medal className="text-slate-400" />;
    if (rank === 3) return <Medal className="text-amber-700" />;
    return <span className="text-muted-foreground">{rank}</span>;
}

export default function LeaderboardPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
       <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Leaderboard
        </h1>
        <p className="text-muted-foreground">
          See who's making the biggest impact.
        </p>
      </div>
      <div className="mt-8">
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-16 text-center">Rank</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead className="text-right">Points</TableHead>
                            <TableHead className="text-right">Total Scans</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leaderboardData.map((item) => (
                            <TableRow key={item.rank}>
                                <TableCell className="text-center font-bold">
                                    <div className="flex items-center justify-center">{getRankIcon(item.rank)}</div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={item.avatar} />
                                            <AvatarFallback>{item.user.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{item.user}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-mono">{item.points.toLocaleString()}</TableCell>
                                <TableCell className="text-right font-mono">{item.scans}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
