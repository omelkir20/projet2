import { Link } from "wouter";
import { Clock, BookOpen } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Course } from "@shared/schema";

export function CourseCard({ course }: { course: Course }) {
  // Compute total duration roughly (demo logic, assumes format "X min" or "X hr")
  const totalLessons = course.lessons?.length || 0;
  
  return (
    <Link href={`/course/${course.id}`} className="block h-full">
      <Card className="h-full flex flex-col group overflow-hidden border-border/50 hover-elevate bg-card">
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img 
            src={course.imageUrl} 
            alt={course.title}
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute top-3 right-3">
            {course.isFree ? (
              <Badge className="bg-emerald-500/90 hover:bg-emerald-500 text-white border-none shadow-lg backdrop-blur-md">
                FREE
              </Badge>
            ) : (
              <Badge variant="secondary" className="bg-white/90 hover:bg-white text-primary border-none shadow-lg backdrop-blur-md font-bold">
                ${(course.price / 100).toFixed(2)}
              </Badge>
            )}
          </div>
        </div>

        <CardHeader className="p-5 pb-2">
          <h3 className="font-display text-lg font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
            {course.title}
          </h3>
        </CardHeader>
        
        <CardContent className="p-5 pt-0 flex-1">
          <p className="text-muted-foreground text-sm line-clamp-2 mt-1">
            {course.description}
          </p>
        </CardContent>

        <CardFooter className="p-5 pt-0 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground bg-slate-50/50 mt-auto">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-primary/70" />
            <span className="font-medium">{totalLessons} lessons</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary/70" />
            <span className="font-medium">Self-paced</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
