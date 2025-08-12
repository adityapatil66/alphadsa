import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { motion } from 'framer-motion';
import { CheckCircle, ExternalLink, Code, ArrowLeft, ArrowRight } from 'lucide-react';
import { dsaChapters } from '@/lib/dsaContent';
import { useAuth } from '@/contexts/AuthContext';
import { CodeEditor } from '@/components/CodeEditor/CodeEditor';

export function LessonPage() {
  const { chapterId, subChapterId, lessonId } = useParams<{ 
    chapterId: string; 
    subChapterId: string; 
    lessonId: string; 
  }>();
  const navigate = useNavigate();
  const { user, updateProgress } = useAuth();
  const [isCodeEditorOpen, setIsCodeEditorOpen] = useState(false);

  const chapter = dsaChapters.find(c => c.id === chapterId);
  const subChapter = chapter?.subChapters.find(s => s.id === subChapterId);
  const lesson = subChapter?.lessons.find(l => l.id === lessonId);

  // Find current lesson index and navigation
  const allLessons = subChapter?.lessons || [];
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;

  if (!chapter || !subChapter || !lesson) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Lesson Not Found</h1>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  if (user?.isGuest) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Restricted</h1>
          <p className="text-muted-foreground mb-6">
            To access full lessons and track progress, please sign up or log in.
          </p>
          <Button onClick={() => navigate('/auth')}>Sign Up Now</Button>
        </div>
      </div>
    );
  }

  const isCompleted = user && user.progress[lesson.id];

  const handleToggleCompletion = () => {
    if (user) {
      updateProgress(lesson.id, !isCompleted);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30';
      case 'Medium': return 'text-yellow-700 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30';
      case 'Hard': return 'text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30';
      default: return 'text-gray-700 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-blue-950 dark:via-background dark:to-blue-950">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-6"
        >
          <button 
            onClick={() => navigate('/')}
            className="hover:text-primary transition-colors"
          >
            DSA Learning Kit
          </button>
          <span>/</span>
          <button 
            onClick={() => navigate(`/chapter/${chapterId}`)}
            className="hover:text-primary transition-colors"
          >
            {chapter.title}
          </button>
          <span>/</span>
          <button 
            onClick={() => navigate(`/chapter/${chapterId}/subchapter/${subChapterId}`)}
            className="hover:text-primary transition-colors"
          >
            {subChapter.title}
          </button>
          <span>/</span>
          <span>{lesson.title}</span>
        </motion.div>

        {/* Lesson Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{lesson.title}</h1>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge className={getDifficultyColor(lesson.difficulty)}>
                  {lesson.difficulty}
                </Badge>
                <Badge variant="outline">
                  Lesson {currentIndex + 1} of {allLessons.length}
                </Badge>
              </div>
            </div>

            {user && (
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={!!isCompleted}
                  onCheckedChange={handleToggleCompletion}
                  id="lesson-completed"
                  className="data-[state=checked]:bg-green-500"
                />
                <label 
                  htmlFor="lesson-completed" 
                  className="text-sm font-medium cursor-pointer"
                >
                  Mark as completed
                </label>
                {isCompleted && <CheckCircle className="h-5 w-5 text-green-500" />}
              </div>
            )}
          </div>
        </motion.div>

        {/* Lesson Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Lesson Content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-base leading-relaxed">{lesson.content}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Problem Links */}
        {lesson.problemLinks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle>Practice Problems</CardTitle>
                <CardDescription>
                  Solve these problems to reinforce your understanding
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {lesson.problemLinks.map((problem) => (
                    <Card key={problem.id} className="group border-2 hover:border-primary/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium mb-1">{problem.title}</h4>
                            <p className="text-sm text-muted-foreground">{problem.platform}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => window.open(problem.url, '_blank')}
                            >
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Solve
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => setIsCodeEditorOpen(true)}
                            >
                              <Code className="h-4 w-4 mr-1" />
                              Code
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-between"
        >
          <div>
            {prevLesson ? (
              <Button
                variant="outline"
                onClick={() => navigate(`/chapter/${chapterId}/subchapter/${subChapterId}/lesson/${prevLesson.id}`)}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous: {prevLesson.title}
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => navigate(`/chapter/${chapterId}/subchapter/${subChapterId}`)}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Sub-chapter
              </Button>
            )}
          </div>

          <div>
            {nextLesson ? (
              <Button
                onClick={() => navigate(`/chapter/${chapterId}/subchapter/${subChapterId}/lesson/${nextLesson.id}`)}
              >
                Next: {nextLesson.title}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={() => navigate(`/chapter/${chapterId}`)}
              >
                Back to Chapter
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </motion.div>

        {/* Code Editor Dialog */}
        <Dialog open={isCodeEditorOpen} onOpenChange={setIsCodeEditorOpen}>
          <DialogContent className="max-w-5xl w-full h-[80vh]">
            <DialogHeader>
              <DialogTitle>Code Editor - {lesson.title}</DialogTitle>
            </DialogHeader>
            <div className="flex-1 overflow-hidden">
              <CodeEditor />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
