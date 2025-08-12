import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Header } from '@/components/Layout/Header';
import { HomePage } from '@/components/Home/HomePage';
import { AuthPage } from '@/components/Auth/AuthPage';
import { ChapterPage } from '@/components/Chapter/ChapterPage';
import { SubChapterPage } from '@/components/SubChapter/SubChapterPage';
import { LessonPage } from '@/components/Lesson/LessonPage';
import { AdminPage } from '@/components/Admin/AdminPage';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-background">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/chapter/:chapterId" element={<ChapterPage />} />
                <Route path="/chapter/:chapterId/subchapter/:subChapterId" element={<SubChapterPage />} />
                <Route path="/chapter/:chapterId/subchapter/:subChapterId/lesson/:lessonId" element={<LessonPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Toaster position="top-right" />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
