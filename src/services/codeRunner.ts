import axios from 'axios';
import { CodeSubmission, CodeResult } from '@/types';

const JUDGE0_API_URL = 'https://judge0-ce.p.rapidapi.com';
const API_KEY = 'YOUR_API_KEY'; // User needs to add their RapidAPI key

const LANGUAGE_IDS = {
  java: 62,
  python: 71,
  cpp: 54
};

export class CodeRunner {
  static async runCode(submission: CodeSubmission): Promise<CodeResult> {
    if (API_KEY === 'YOUR_API_KEY') {
      return {
        output: 'Please add your Judge0 API key in the environment variables to run code.',
        error: 'API_KEY not configured'
      };
    }

    try {
      // Submit code for execution
      const submitResponse = await axios.post(
        `${JUDGE0_API_URL}/submissions`,
        {
          language_id: LANGUAGE_IDS[submission.language],
          source_code: btoa(submission.code),
          stdin: submission.input ? btoa(submission.input) : undefined
        },
        {
          headers: {
            'X-RapidAPI-Key': API_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
          }
        }
      );

      const token = submitResponse.data.token;

      // Poll for result
      let attempts = 0;
      const maxAttempts = 10;

      while (attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const resultResponse = await axios.get(
          `${JUDGE0_API_URL}/submissions/${token}`,
          {
            headers: {
              'X-RapidAPI-Key': API_KEY,
              'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
            }
          }
        );

        const result = resultResponse.data;

        if (result.status?.id > 2) {
          return {
            output: result.stdout ? atob(result.stdout) : '',
            error: result.stderr ? atob(result.stderr) : result.compile_output ? atob(result.compile_output) : undefined,
            executionTime: result.time
          };
        }

        attempts++;
      }

      return {
        output: '',
        error: 'Execution timeout'
      };
    } catch (error) {
      return {
        output: '',
        error: 'Failed to execute code. Please check your API configuration.'
      };
    }
  }
}
