import React, { useState } from 'react';
import { Editor } from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Play, Square, Download, Settings } from 'lucide-react';
import { CodeSubmission, CodeResult } from '@/types';
import { CodeRunner } from '@/services/codeRunner';
import { useTheme } from '@/contexts/ThemeContext';
import { toast } from 'sonner';

const defaultCode = {
  java: `public class Solution {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
  python: `def main():
    print("Hello, World!")

if __name__ == "__main__":
    main()`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`
};

export function CodeEditor() {
  const { theme } = useTheme();
  const [language, setLanguage] = useState<'java' | 'python' | 'cpp'>('python');
  const [code, setCode] = useState(defaultCode[language]);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [executionTime, setExecutionTime] = useState<number | null>(null);

  const handleLanguageChange = (newLanguage: 'java' | 'python' | 'cpp') => {
    setLanguage(newLanguage);
    setCode(defaultCode[newLanguage]);
    setOutput('');
    setExecutionTime(null);
  };

  const handleRunCode = async () => {
    if (!code.trim()) {
      toast.error('Please write some code first');
      return;
    }

    setIsRunning(true);
    setOutput('Running code...');

    try {
      const submission: CodeSubmission = {
        language,
        code,
        input: input.trim() || undefined
      };

      const result: CodeResult = await CodeRunner.runCode(submission);
      
      if (result.error) {
        setOutput(`Error:\n${result.error}`);
        toast.error('Code execution failed');
      } else {
        setOutput(result.output || 'Code executed successfully (no output)');
        setExecutionTime(result.executionTime || null);
        toast.success('Code executed successfully');
      }
    } catch (error) {
      setOutput('Failed to execute code. Please try again.');
      toast.error('Execution failed');
    } finally {
      setIsRunning(false);
    }
  };

  const handleStopExecution = () => {
    setIsRunning(false);
    setOutput('Execution stopped');
  };

  const handleDownloadCode = () => {
    const extensions = { java: '.java', python: '.py', cpp: '.cpp' };
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solution${extensions[language]}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Code downloaded successfully');
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="python">Python</SelectItem>
              <SelectItem value="java">Java</SelectItem>
              <SelectItem value="cpp">C++</SelectItem>
            </SelectContent>
          </Select>

          <Badge variant="outline" className="text-xs">
            Judge0 API Integration
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          {executionTime && (
            <Badge variant="secondary" className="text-xs">
              {executionTime.toFixed(2)}s
            </Badge>
          )}
          
          <Button
            size="sm"
            variant="outline"
            onClick={handleDownloadCode}
          >
            <Download className="h-4 w-4" />
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={isRunning ? handleStopExecution : handleRunCode}
            disabled={!code.trim()}
          >
            {isRunning ? (
              <>
                <Square className="h-4 w-4 mr-2" />
                Stop
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Run Code
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Editor and Output */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">
        {/* Code Editor */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Code Editor</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <div className="h-96 lg:h-full">
                <Editor
                  height="100%"
                  language={language === 'cpp' ? 'cpp' : language}
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  theme={theme === 'dark' ? 'vs-dark' : 'light'}
                  options={{
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    lineNumbers: 'on',
                    roundedSelection: false,
                    scrollbar: {
                      vertical: 'auto',
                      horizontal: 'auto',
                    },
                    automaticLayout: true,
                    tabSize: 2,
                    insertSpaces: true,
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Input and Output */}
        <div className="space-y-4">
          {/* Input */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Input</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter input for your program (optional)"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-20 text-sm font-mono"
              />
            </CardContent>
          </Card>

          {/* Output */}
          <Card className="flex-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Output</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="min-h-32 max-h-48 overflow-auto bg-muted p-3 rounded-md">
                <pre className="text-sm font-mono whitespace-pre-wrap">
                  {output || 'Run your code to see the output here...'}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* API Configuration Notice */}
      <div className="text-xs text-muted-foreground bg-muted p-3 rounded-md">
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4" />
          <span>
            To run code, configure your Judge0 API key in the environment variables. 
            Get your free API key from RapidAPI.
          </span>
        </div>
      </div>
    </div>
  );
}
