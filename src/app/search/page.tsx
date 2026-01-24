import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";

export default function SearchPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Smart Product Search
        </h1>
        <p className="text-muted-foreground">
          Find products and compare their eco-impact.
        </p>
      </div>
      <div className="mt-8">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search for products like 'water bottle', 'shampoo'..." className="pl-10" />
        </div>
        <div className="mt-8 flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">Search results will appear here.</p>
        </div>
      </div>
    </div>
  );
}
