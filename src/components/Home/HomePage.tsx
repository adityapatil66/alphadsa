import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Trophy, Lock, ArrowRight, Star } from 'lucide-react';
import { dsaChapters } from '@/lib/dsaContent';
import { useAuth } from '@/contexts/AuthContext';

export function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const getTotalLessons = (chapterId: string) => {
    const chapter = dsaChapters.find(c => c.id === chapterId);
    return chapter?.subChapters.reduce((total, sub) => total + sub.lessons.length, 0) || 0;
  };

  const getCompletedLessons = (chapterId: string) => {
    if (!user || user.isGuest) return 0;
    const chapter = dsaChapters.find(c => c.id === chapterId);
    if (!chapter) return 0;
    
    let completed = 0;
    chapter.subChapters.forEach(sub => {
      sub.lessons.forEach(lesson => {
        if (user.progress[lesson.id]) completed++;
      });
    });
    return completed;
  };

  const getChapterProgress = (chapterId: string) => {
    const total = getTotalLessons(chapterId);
    const completed = getCompletedLessons(chapterId);
    return total > 0 ? (completed / total) * 100 : 0;
  };

  const getDifficultyColor = (chapterId: string) => {
    const easyChapters = ['learn-basics', 'sorting', 'arrays'];
    const hardChapters = ['dynamic-programming', 'tries', 'advanced-graphs'];
    
    if (easyChapters.includes(chapterId)) return 'bg-green-500';
    if (hardChapters.includes(chapterId)) return 'bg-red-500';
    return 'bg-yellow-500';
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-blue-950 dark:via-background dark:to-blue-950">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Star className="h-4 w-4" />
            <span className="text-sm font-medium">Complete DSA Learning Path</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            DSA Learning Kit
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Master Data Structures & Algorithms with our comprehensive, notebook-style learning platform. 
            Track your progress and practice with our built-in code editor.
          </p>
          
          {user && (
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <span className="font-medium">Welcome back, {user.name}!</span>
              </div>
              {!user.isGuest && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Overall Progress:</span>
                  <Progress value={25} className="w-20" />
                  <span className="text-sm font-medium">25%</span>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Chapters Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {dsaChapters.map((chapter, index) => {
            const totalLessons = getTotalLessons(chapter.id);
            const progress = getChapterProgress(chapter.id);
            const isLocked = user?.isGuest && !chapter.isComingSoon;

            return (
              <motion.div key={chapter.id} variants={item}>
                <Card 
                  className={`group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer border-2 ${
                    chapter.isComingSoon 
                      ? 'border-dashed border-muted-foreground/30 bg-muted/30' 
                      : isLocked
                      ? 'border-muted bg-muted/50'
                      : 'border-border hover:border-primary/50 bg-card'
                  }`}
                  onClick={() => {
                    if (chapter.isComingSoon) return;
                    if (isLocked) {
                      navigate('/auth');
                      return;
                    }
                    navigate(`/chapter/${chapter.id}`);
                  }}
                >
                  {/* Chapter Number Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <div className={`w-8 h-8 rounded-full ${getDifficultyColor(chapter.id)} flex items-center justify-center text-white text-sm font-bold`}>
                      {index + 1}
                    </div>
                  </div>

                  {/* Lock Icon for Guests */}
                  {isLocked && (
                    <div className="absolute top-4 right-4 z-10">
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )}

                  <CardHeader className="pb-3 pt-16">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className={`text-lg font-bold mb-2 ${chapter.isComingSoon ? 'text-muted-foreground' : ''}`}>
                          {chapter.title}
                        </CardTitle>
                        <CardDescription className="text-sm line-clamp-2">
                          {chapter.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    {chapter.isComingSoon ? (
                      <div className="space-y-3">
                        <Badge variant="secondary" className="text-xs">
                          Coming Soon
                        </Badge>
                        <p className="text-xs text-muted-foreground">
                          Check out our DSA Learning Kit while we finish this section! 
                          You'll be notified when Web Dev content is ready.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4" />
                            <span>{totalLessons} lessons</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>~{Math.ceil(totalLessons * 0.5)}h</span>
                          </div>
                        </div>

                        {user && !user.isGuest && progress > 0 && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{Math.round(progress)}%</span>
                            </div>
                            <Progress value={progress} className="h-2" />
                          </div>
                        )}

                        {isLocked ? (
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Lock className="h-3 w-3" />
                            <span>Sign up to access full content</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                            <span className="text-sm font-medium">Start Learning</span>
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>

                  {/* Hover Overlay */}
                  {!chapter.isComingSoon && !isLocked && (
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  )}
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Guest User Notice */}
        {user?.isGuest && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <Card className="max-w-md mx-auto border-2 border-dashed border-primary/30 bg-primary/5">
              <CardContent className="p-6">
                <Lock className="h-8 w-8 text-primary mx-auto mb-4" />
                <p className="text-sm text-muted-foreground mb-4">
                  To access full lessons and track progress, please sign up or log in.
                </p>
                <Button onClick={() => navigate('/auth')} className="w-full">
                  Sign Up Now
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
