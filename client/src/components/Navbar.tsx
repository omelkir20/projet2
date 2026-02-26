import { Link } from "wouter";
import { BookOpen, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <span className="font-display font-bold text-xl text-foreground">
            Lumina<span className="text-primary">Learn</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex font-medium">
            Browse Courses
          </Button>
          <Button className="rounded-full shadow-md hover:shadow-lg transition-all font-semibold gap-2">
            <Sparkles className="w-4 h-4" /> Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
}
