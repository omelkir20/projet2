import { useRoute } from "wouter";
import { ArrowLeft, PlayCircle, Clock, BookOpen, CheckCircle2, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useCourse } from "@/hooks/use-courses";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function CourseDetails() {
  const [, params] = useRoute("/course/:id");
  const courseId = params?.id ? parseInt(params.id, 10) : 0;
  
  const { data: course, isLoading, error } = useCourse(courseId);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4 opacity-50" />
        <h2 className="text-2xl font-bold font-display text-foreground mb-2">Course not found</h2>
        <p className="text-muted-foreground mb-6">We couldn't load this course's details.</p>
        <Link href="/">
          <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4"/> Back to catalog</Button>
        </Link>
      </div>
    );
  }

  if (isLoading || !course) {
    return (
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <Skeleton className="h-8 w-24 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-[400px] w-full rounded-2xl mt-8" />
          </div>
          <div>
            <Skeleton className="h-[300px] w-full rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Dark modern header for the course details */}
      <div className="bg-slate-900 text-slate-50 pt-10 pb-20 px-4 md:px-8 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white transition-colors mb-8 text-sm font-medium">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to courses
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3 space-y-6">
              <div className="flex gap-3 items-center">
                {course.isFree ? (
                  <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none px-3 py-1">Free Course</Badge>
                ) : (
                  <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-3 py-1">Premium</Badge>
                )}
                <Badge variant="outline" className="text-slate-300 border-slate-700 px-3 py-1">Beginner Friendly</Badge>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                {course.title}
              </h1>
              
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span>{course.lessons.length} Modules</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Self-paced learning</span>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              {/* Floating enrollment card that overlaps the dark section and light body */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white text-slate-900 rounded-3xl p-6 shadow-2xl lg:translate-y-24 border border-slate-100"
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-6 relative group">
                  <img src={course.imageUrl} alt={course.title} className="object-cover w-full h-full" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-14 h-14 text-white drop-shadow-md" />
                  </div>
                </div>
                
                <div className="mb-6">
                  <span className="text-3xl font-display font-bold">
                    {course.isFree ? "Free" : `$${(course.price / 100).toFixed(2)}`}
                  </span>
                </div>
                
                <Button className="w-full h-12 text-lg font-semibold rounded-xl bg-primary hover:bg-primary/90 hover:scale-[1.02] transition-transform shadow-lg shadow-primary/30">
                  Enroll Now
                </Button>
                
                <div className="mt-6 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Full lifetime access
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> AI Assistant support
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Certificate of completion
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto max-w-5xl px-4 md:px-8 mt-12 lg:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">Course Syllabus</h2>
            
            <div className="bg-card border rounded-2xl overflow-hidden shadow-sm">
              {course.lessons.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  No modules published yet.
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {course.lessons.map((lesson, idx) => (
                    <div key={idx} className="p-5 flex items-start gap-4 hover:bg-slate-50 transition-colors group cursor-default">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-foreground mb-1 group-hover:text-primary transition-colors">{lesson.title}</h4>
                        <div className="flex items-center text-sm text-muted-foreground gap-1.5">
                          <Clock className="w-4 h-4" /> {lesson.duration}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <PlayCircle className="w-6 h-6 text-primary" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
