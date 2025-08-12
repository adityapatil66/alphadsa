import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Lock, CheckCircle, ExternalLink } from 'lucide-react';
import { dsaChapters } from '@/lib/dsaContent';
import { useAuth } from '@/contexts/AuthContext';

export function SubChapterPage() {
  const { chapterId, subChapterId } = useParams<{ chapterId: string; subChapterId: string }>();
  const navigate = useNavigate();
  const { user, updateProgress } = useAuth();

  const chapter = dsaChapters.find(c => c.id === chapterId);
  const subChapter = chapter?.subChapters.find(s => s.id === subChapterId);

  if (!chapter || !subChapter) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Sub-chapter Not Found</h1>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getDifficultyTextColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-700 dark:text-green-400';
      case 'Medium': return 'text-yellow-700 dark:text-yellow-400';
      case 'Hard': return 'text-red-700 dark:text-red-400';
      default: return 'text-gray-700 dark:text-gray-400';
    }
  };

  const isLessonCompleted = (lessonId: string) => {
    return user && !user.isGuest && user.progress[lessonId];
  };

  const handleLessonToggle = (lessonId: string, completed: boolean) => {
    if (user && !user.isGuest) {
      updateProgress(lessonId, completed);
    }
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
        {/* Sub-chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span>DSA Learning Kit</span>
            <span>/</span>
            <button 
              onClick={() => navigate(`/chapter/${chapterId}`)}
              className="hover:text-primary transition-colors"
            >
              {chapter.title}
            </button>
            <span>/</span>
            <span>{subChapter.title}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{subChapter.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant="outline" className="text-sm">
              {subChapter.lessons.length} Lessons
            </Badge>
            <Badge variant="outline" className="text-sm">
              ~{Math.ceil(subChapter.lessons.length * 0.5)}h duration
            </Badge>
          </div>
        </motion.div>

        {/* Lessons List */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-4"
        >
          {subChapter.lessons.map((lesson, index) => {
            const isCompleted = isLessonCompleted(lesson.id);
            const isLocked = user?.isGuest;

            return (
              <motion.div key={lesson.id} variants={item}>
                <Card 
                  className={`group relative overflow-hidden transition-all duration-300 hover:shadow-lg cursor-pointer border-2 ${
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
                    navigate(`/chapter/${chapterId}/subchapter/${subChapterId}/lesson/${lesson.id}`);
                  }}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start gap-4">
                      {/* Lesson Number / Completion Status */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${
                        isCompleted ? 'bg-green-500' : getDifficultyColor(lesson.difficulty)
                      }`}>
                        {isCompleted ? <CheckCircle className="h-5 w-5" /> : index + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <CardTitle className="text-lg font-bold mb-2 line-clamp-2">
                              {lesson.title}
                            </CardTitle>
                            <CardDescription className="text-sm line-clamp-2 mb-3">
                              {lesson.content.substring(0, 150)}...
                            </CardDescription>
                            
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${getDifficultyTextColor(lesson.difficulty)}`}
                              >
                                {lesson.difficulty}
                              </Badge>
                              
                              {lesson.problemLinks.length > 0 && (
                                <Badge variant="secondary" className="text-xs">
                                  {lesson.problemLinks.length} Problem{lesson.problemLinks.length > 1 ? 's' : ''}
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-3">
                            {user && !user.isGuest && (
                              <Checkbox
                                checked={isCompleted}
                                onCheckedChange={(checked) => {
                                  handleLessonToggle(lesson.id, !!checked);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="data-[state=checked]:bg-green-500"
                              />
                            )}

                            {isLocked ? (
                              <Lock className="h-5 w-5 text-muted-foreground" />
                            ) : (
                              <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  {/* Problem Links Preview */}
                  {lesson.problemLinks.length > 0 && !isLocked && (
                    <CardContent className="pt-0">
                      <div className="flex flex-wrap gap-2">
                        {lesson.problemLinks.slice(0, 2).map((problem) => (
                          <Button
                            key={problem.id}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(problem.url, '_blank');
                            }}
                          >
                            <ExternalLink className="h-3 w-3 mr-1" />
                            {problem.platform}
                          </Button>
                        ))}
                        {lesson.problemLinks.length > 2 && (
                          <span className="text-xs text-muted-foreground flex items-center">
                            +{lesson.problemLinks.length - 2} more
                          </span>
                        )}
                      </div>
                    </CardContent>
                  )}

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
