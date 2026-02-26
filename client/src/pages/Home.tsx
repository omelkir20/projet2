import { ArrowRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import { useCourses } from "@/hooks/use-courses";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: courses, isLoading, error } = useCourses();

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-0 inset-x-0 h-full overflow-hidden -z-10 bg-slate-50">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute top-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              New AI Assistant Available
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.1]">
              Unlock Your Potential with <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Smart Learning
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Master new skills with our expertly crafted courses. Get instant help anytime from your personal AI learning assistant.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <div className="relative w-full shadow-lg rounded-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  placeholder="What do you want to learn?" 
                  className="pl-12 h-14 rounded-full border-2 border-primary/20 bg-white/80 backdrop-blur-sm focus-visible:ring-primary/20 text-base"
                />
              </div>
              <Button className="h-14 px-8 rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all w-full sm:w-auto text-base">
                Explore <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground">Featured Courses</h2>
            <p className="text-muted-foreground mt-2 text-lg">Hand-picked courses to start your journey</p>
          </div>
        </div>

        {error ? (
          <div className="p-8 text-center bg-destructive/10 text-destructive rounded-2xl border border-destructive/20 font-medium">
            Failed to load courses. Please try refreshing the page.
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-6 w-3/4 rounded" />
                <Skeleton className="h-4 w-full rounded" />
                <Skeleton className="h-4 w-2/3 rounded" />
              </div>
            ))}
          </div>
        ) : courses?.length === 0 ? (
          <div className="text-center py-20 bg-muted/50 rounded-3xl border border-dashed">
            <h3 className="text-xl font-display font-semibold mb-2">No courses available</h3>
            <p className="text-muted-foreground">Check back later for new content!</p>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            {courses?.map((course) => (
              <motion.div 
                key={course.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}
