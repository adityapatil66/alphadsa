import { Chapter } from '@/types';

export const dsaChapters: Chapter[] = [
  {
    id: 'learn-basics',
    title: 'Learn the Basics',
    description: 'Foundation concepts of programming and complexity analysis',
    subChapters: [
      {
        id: 'time-complexity',
        title: 'Time & Space Complexity',
        lessons: [
          {
            id: 'intro-to-complexity',
            title: 'Introduction to Time Complexity',
            content: 'Time complexity is a computational complexity that describes the amount of computer time it takes to run an algorithm...',
            difficulty: 'Easy',
            problemLinks: [
              {
                id: 'tc-1',
                title: 'Basic Time Complexity Problems',
                url: 'https://leetcode.com/problems/two-sum/',
                platform: 'LeetCode'
              }
            ]
          },
          {
            id: 'space-complexity',
            title: 'Space Complexity Analysis',
            content: 'Space complexity is a measure of the amount of working storage an algorithm needs...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      },
      {
        id: 'basic-math',
        title: 'Basic Maths',
        lessons: [
          {
            id: 'count-digits',
            title: 'Count Digits in a Number',
            content: 'Learn how to count the number of digits in a given number using mathematical operations...',
            difficulty: 'Easy',
            problemLinks: [
              {
                id: 'cd-1',
                title: 'Count Digits',
                url: 'https://practice.geeksforgeeks.org/problems/count-digits5716/1',
                platform: 'GeeksforGeeks'
              }
            ]
          },
          {
            id: 'reverse-number',
            title: 'Reverse a Number',
            content: 'Algorithm to reverse the digits of a given number...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'sorting',
    title: 'Sorting Algorithms',
    description: 'Learn all sorting techniques from basic to advanced',
    subChapters: [
      {
        id: 'basic-sorting',
        title: 'Basic Sorting Algorithms',
        lessons: [
          {
            id: 'bubble-sort',
            title: 'Bubble Sort',
            content: 'Bubble sort is a simple sorting algorithm that repeatedly steps through the list...',
            difficulty: 'Easy',
            problemLinks: [
              {
                id: 'bs-1',
                title: 'Implement Bubble Sort',
                url: 'https://practice.geeksforgeeks.org/problems/bubble-sort/1',
                platform: 'GeeksforGeeks'
              }
            ]
          },
          {
            id: 'selection-sort',
            title: 'Selection Sort',
            content: 'Selection sort algorithm finds the minimum element and places it at the beginning...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'arrays',
    title: 'Arrays',
    description: 'Master array manipulation and problem-solving techniques',
    subChapters: [
      {
        id: 'easy-array',
        title: 'Easy Array Problems',
        lessons: [
          {
            id: 'largest-element',
            title: 'Find Largest Element in Array',
            content: 'Learn different approaches to find the largest element in an array...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    description: 'Master the art of binary search and its applications',
    subChapters: [
      {
        id: 'basic-bs',
        title: 'Basic Binary Search',
        lessons: [
          {
            id: 'binary-search-intro',
            title: 'Introduction to Binary Search',
            content: 'Binary search is a search algorithm that finds the position of a target value...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'strings',
    title: 'Strings',
    description: 'String manipulation and pattern matching algorithms',
    subChapters: [
      {
        id: 'basic-strings',
        title: 'Basic String Operations',
        lessons: [
          {
            id: 'string-basics',
            title: 'String Fundamentals',
            content: 'Learn about string operations, indexing, and basic manipulations...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'linked-list',
    title: 'Linked Lists',
    description: 'Master linked list operations and problem-solving',
    subChapters: [
      {
        id: 'singly-ll',
        title: 'Singly Linked Lists',
        lessons: [
          {
            id: 'll-intro',
            title: 'Introduction to Linked Lists',
            content: 'A linked list is a linear data structure where elements are stored in nodes...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'recursion',
    title: 'Recursion',
    description: 'Master recursive thinking and problem-solving',
    subChapters: [
      {
        id: 'basic-recursion',
        title: 'Basic Recursion',
        lessons: [
          {
            id: 'recursion-intro',
            title: 'Introduction to Recursion',
            content: 'Recursion is a programming technique where a function calls itself...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'bit-manipulation',
    title: 'Bit Manipulation',
    description: 'Learn bitwise operations and their applications',
    subChapters: [
      {
        id: 'basic-bits',
        title: 'Basic Bit Operations',
        lessons: [
          {
            id: 'bit-intro',
            title: 'Introduction to Bit Manipulation',
            content: 'Bit manipulation involves working with individual bits of numbers...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'stack-queue',
    title: 'Stacks and Queues',
    description: 'Master stack and queue data structures',
    subChapters: [
      {
        id: 'stacks',
        title: 'Stacks',
        lessons: [
          {
            id: 'stack-intro',
            title: 'Introduction to Stacks',
            content: 'A stack is a linear data structure that follows LIFO principle...',
            difficulty: 'Easy',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'sliding-window',
    title: 'Sliding Window & Two Pointers',
    description: 'Master efficient array and string processing techniques',
    subChapters: [
      {
        id: 'sliding-window-basic',
        title: 'Basic Sliding Window',
        lessons: [
          {
            id: 'sw-intro',
            title: 'Introduction to Sliding Window',
            content: 'Sliding window technique is used to reduce time complexity...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'heaps',
    title: 'Heaps',
    description: 'Priority queues and heap data structure',
    subChapters: [
      {
        id: 'basic-heaps',
        title: 'Basic Heap Operations',
        lessons: [
          {
            id: 'heap-intro',
            title: 'Introduction to Heaps',
            content: 'A heap is a specialized tree-based data structure...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'greedy',
    title: 'Greedy Algorithms',
    description: 'Learn greedy approach to problem solving',
    subChapters: [
      {
        id: 'basic-greedy',
        title: 'Basic Greedy Problems',
        lessons: [
          {
            id: 'greedy-intro',
            title: 'Introduction to Greedy Algorithms',
            content: 'Greedy algorithms make locally optimal choices...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'binary-trees',
    title: 'Binary Trees',
    description: 'Master tree data structure and algorithms',
    subChapters: [
      {
        id: 'basic-trees',
        title: 'Basic Tree Operations',
        lessons: [
          {
            id: 'tree-intro',
            title: 'Introduction to Binary Trees',
            content: 'A binary tree is a hierarchical data structure...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'bst',
    title: 'Binary Search Trees',
    description: 'Learn BST operations and applications',
    subChapters: [
      {
        id: 'basic-bst',
        title: 'Basic BST Operations',
        lessons: [
          {
            id: 'bst-intro',
            title: 'Introduction to BST',
            content: 'A Binary Search Tree is a binary tree with ordering property...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'graphs',
    title: 'Graphs',
    description: 'Master graph algorithms and traversals',
    subChapters: [
      {
        id: 'graph-traversal',
        title: 'Graph Traversal',
        lessons: [
          {
            id: 'graph-intro',
            title: 'Introduction to Graphs',
            content: 'A graph is a collection of vertices connected by edges...',
            difficulty: 'Medium',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    description: 'Master the art of optimization using DP',
    subChapters: [
      {
        id: 'basic-dp',
        title: 'Basic DP Problems',
        lessons: [
          {
            id: 'dp-intro',
            title: 'Introduction to Dynamic Programming',
            content: 'Dynamic Programming is an optimization technique...',
            difficulty: 'Hard',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'tries',
    title: 'Tries',
    description: 'Learn trie data structure for string processing',
    subChapters: [
      {
        id: 'basic-tries',
        title: 'Basic Trie Operations',
        lessons: [
          {
            id: 'trie-intro',
            title: 'Introduction to Tries',
            content: 'A trie is a tree-like data structure for storing strings...',
            difficulty: 'Hard',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'advanced-graphs',
    title: 'Advanced Graph Algorithms',
    description: 'Advanced graph algorithms and applications',
    subChapters: [
      {
        id: 'shortest-path',
        title: 'Shortest Path Algorithms',
        lessons: [
          {
            id: 'dijkstra',
            title: 'Dijkstra Algorithm',
            content: 'Dijkstra algorithm finds shortest path in weighted graphs...',
            difficulty: 'Hard',
            problemLinks: []
          }
        ]
      }
    ]
  },
  {
    id: 'web-dev-roadmap',
    title: 'Web Development Roadmap',
    description: 'Complete guide to becoming a full-stack developer',
    isComingSoon: true,
    subChapters: []
  }
];
