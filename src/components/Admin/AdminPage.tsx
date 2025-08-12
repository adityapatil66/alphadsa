import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, BookOpen, Users, BarChart3, Settings } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { dsaChapters } from '@/lib/dsaContent';
import { toast } from 'sonner';

export function AdminPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [newChapter, setNewChapter] = useState({ title: '', description: '' });
  const [newLesson, setNewLesson] = useState({
    title: '',
    content: '',
    difficulty: 'Easy',
    chapterId: '',
    subChapterId: ''
  });

  if (!user?.isAdmin) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-6">You need admin privileges to access this page.</p>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const handleAddChapter = () => {
    if (!newChapter.title || !newChapter.description) {
      toast.error('Please fill in all fields');
      return;
    }
    
    // Mock implementation - in real app, this would call an API
    toast.success('Chapter added successfully!');
    setNewChapter({ title: '', description: '' });
  };

  const handleAddLesson = () => {
    if (!newLesson.title || !newLesson.content || !newLesson.chapterId || !newLesson.subChapterId) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Mock implementation - in real app, this would call an API
    toast.success('Lesson added successfully!');
    setNewLesson({
      title: '',
      content: '',
      difficulty: 'Easy',
      chapterId: '',
      subChapterId: ''
    });
  };

  const stats = {
    totalChapters: dsaChapters.length,
    totalLessons: dsaChapters.reduce((total, chapter) => 
      total + chapter.subChapters.reduce((subTotal, sub) => subTotal + sub.lessons.length, 0), 0),
    totalUsers: 1247, // Mock data
    activeUsers: 89 // Mock data
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-blue-950 dark:via-background dark:to-blue-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Admin Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Manage content, users, and platform settings
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Chapters</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalChapters}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLessons}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeUsers}</div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Admin Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="content" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="content">Content Management</TabsTrigger>
              <TabsTrigger value="users">User Management</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Content Management */}
            <TabsContent value="content" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Add Chapter */}
                <Card>
                  <CardHeader>
                    <CardTitle>Add New Chapter</CardTitle>
                    <CardDescription>Create a new learning chapter</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="chapter-title">Chapter Title</Label>
                      <Input
                        id="chapter-title"
                        value={newChapter.title}
                        onChange={(e) => setNewChapter({ ...newChapter, title: e.target.value })}
                        placeholder="Enter chapter title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="chapter-description">Description</Label>
                      <Textarea
                        id="chapter-description"
                        value={newChapter.description}
                        onChange={(e) => setNewChapter({ ...newChapter, description: e.target.value })}
                        placeholder="Enter chapter description"
                      />
                    </div>
                    <Button onClick={handleAddChapter} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Chapter
                    </Button>
                  </CardContent>
                </Card>

                {/* Add Lesson */}
                <Card>
                  <CardHeader>
                    <CardTitle>Add New Lesson</CardTitle>
                    <CardDescription>Create a new lesson within a chapter</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="lesson-title">Lesson Title</Label>
                      <Input
                        id="lesson-title"
                        value={newLesson.title}
                        onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                        placeholder="Enter lesson title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lesson-content">Content</Label>
                      <Textarea
                        id="lesson-content"
                        value={newLesson.content}
                        onChange={(e) => setNewLesson({ ...newLesson, content: e.target.value })}
                        placeholder="Enter lesson content"
                        className="min-h-24"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="lesson-difficulty">Difficulty</Label>
                        <Select value={newLesson.difficulty} onValueChange={(value) => 
                          setNewLesson({ ...newLesson, difficulty: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Easy">Easy</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Hard">Hard</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="lesson-chapter">Chapter</Label>
                        <Select value={newLesson.chapterId} onValueChange={(value) => 
                          setNewLesson({ ...newLesson, chapterId: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select chapter" />
                          </SelectTrigger>
                          <SelectContent>
                            {dsaChapters.filter(c => !c.isComingSoon).map(chapter => (
                              <SelectItem key={chapter.id} value={chapter.id}>
                                {chapter.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button onClick={handleAddLesson} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Lesson
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Existing Chapters */}
              <Card>
                <CardHeader>
                  <CardTitle>Existing Chapters</CardTitle>
                  <CardDescription>Manage your current chapters and lessons</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dsaChapters.slice(0, 5).map((chapter) => (
                      <div key={chapter.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{chapter.title}</h4>
                          <p className="text-sm text-muted-foreground">{chapter.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="outline">
                              {chapter.subChapters.length} sub-chapters
                            </Badge>
                            <Badge variant="outline">
                              {chapter.subChapters.reduce((total, sub) => total + sub.lessons.length, 0)} lessons
                            </Badge>
                            {chapter.isComingSoon && (
                              <Badge variant="secondary">Coming Soon</Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* User Management */}
            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage user accounts and permissions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">User management features coming soon...</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics */}
            <TabsContent value="analytics">
              <Card>
                <CardHeader>
                  <CardTitle>Analytics & Reports</CardTitle>
                  <CardDescription>View platform usage statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Analytics dashboard coming soon...</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings */}
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Settings</CardTitle>
                  <CardDescription>Configure platform settings and preferences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Settings className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Settings panel coming soon...</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
