import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, Lock, CheckCircle } from 'lucide-react';
import { dsaChapters } from '@/lib/dsaContent';
import { useAuth } from '@/contexts/AuthContext';

export function ChapterPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const chapter = dsaChapters.find(c => c.id === chapterId);

  if (!chapter) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Chapter Not Found</h1>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const getSubChapterProgress = (subChapterId: string) => {
    if (!user || user.isGuest) return 0;
    const subChapter = chapter.subChapters.find(s => s.id === subChapterId);
    if (!subChapter) return 0;
    
    const completed = subChapter.lessons.filter(lesson => user.progress[lesson.id]).length;
    return subChapter.lessons.length > 0 ? (completed / subChapter.lessons.length) * 100 : 0;
  };

  const isSubChapterCompleted = (subChapterId: string) => {
    return getSubChapterProgress(subChapterId) === 100;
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
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span>DSA Learning Kit</span>
            <span>/</span>
            <span>{chapter.title}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{chapter.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">{chapter.description}</p>
          
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant="outline" className="text-sm">
              {chapter.subChapters.length} Sub-chapters
            </Badge>
            <Badge variant="outline" className="text-sm">
              {chapter.subChapters.reduce((total, sub) => total + sub.lessons.length, 0)} Lessons
            </Badge>
          </div>
        </motion.div>

        {/* Sub-chapters Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6 md:grid-cols-2"
        >
          {chapter.subChapters.map((subChapter, index) => {
            const progress = getSubChapterProgress(subChapter.id);
            const isCompleted = isSubChapterCompleted(subChapter.id);
            const isLocked = user?.isGuest;

            return (
              <motion.div key={subChapter.id} variants={item}>
                <Card 
                  className={`group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer border-2 ${
                    isLocked
                      ? 'border-muted bg-muted/50'
                      : isCompleted
                      ? 'border-green-500/50 bg-green-50 dark:bg-green-950/20'
                      : 'border-border hover:border-primary/50 bg-card'
                  }`}
                  onClick={() => {
                    if (isLocked) {
                      navigate('/auth');
                      return;
                    }
                    navigate(`/chapter/${chapterId}/subchapter/${subChapter.id}`);
                  }}
                >
                  {/* Sub-chapter Number */}
                  <div className="absolute top-4 left-4 z-10">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                      isCompleted ? 'bg-green-500' : 'bg-primary'
                    }`}>
                      {isCompleted ? <CheckCircle className="h-4 w-4" /> : index + 1}
                    </div>
                  </div>

                  {/* Lock Icon for Guests */}
                  {isLocked && (
                    <div className="absolute top-4 right-4 z-10">
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )}

                  <CardHeader className="pb-3 pt-16">
                    <CardTitle className="text-lg font-bold mb-2">
                      {subChapter.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {subChapter.lessons.length} lessons in this sub-chapter
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4" />
                          <span>{subChapter.lessons.length} lessons</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>~{Math.ceil(subChapter.lessons.length * 0.5)}h</span>
                        </div>
                      </div>

                      {/* Lesson Difficulty Preview */}
                      <div className="flex gap-1">
                        {subChapter.lessons.slice(0, 5).map((lesson, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              lesson.difficulty === 'Easy' ? 'bg-green-500' :
                              lesson.difficulty === 'Medium' ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                          />
                        ))}
                        {subChapter.lessons.length > 5 && (
                          <span className="text-xs text-muted-foreground">+{subChapter.lessons.length - 5}</span>
                        )}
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
                          <span>Sign up to access lessons</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                          <span className="text-sm font-medium">
                            {isCompleted ? 'Review Lessons' : 'Start Learning'}
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  </CardContent>

                  {/* Hover Overlay */}
                  {!isLocked && (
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
