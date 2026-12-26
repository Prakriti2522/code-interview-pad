export const dsaQuestions = {
  none: {
    title: "Select DSA Problem...",
    code: null,
  },
  twoSum: {
    title: "1. Two Sum (Array)",
    code: {
      javascript: `// Problem: Find two indices whose values add up to target.\n// Input: nums =, target = 9\n\nfunction twoSum(nums, target) {\n    // Write your code here\n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));`,
      python: `# Problem: Find two indices whose values add up to target.\n# Input: nums =, target = 9\n\ndef two_sum(nums, target):\n    # Write your code here\n    pass\n\nprint(two_sum([2, 7, 11, 15], 9))`,
      cpp: `// Problem: Find two indices whose values add up to target.\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {2, 7, 11, 15};\n    int target = 9;\n    // Write your code here\n    return 0;\n}`,
      java: `// Problem: Find two indices whose values add up to target.\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {2, 7, 11, 15};\n        int target = 9;\n        // Write your code here\n    }\n}`,
    },
  },
  validParentheses: {
    title: "2. Valid Parentheses (Stack)",
    code: {
      javascript: `// Problem: Check if brackets '()[]{}' are balanced.\nfunction isValid(s) {\n    // Write your code here\n}\n\nconsole.log(isValid("({[]})"));`,
      python: `# Problem: Check if brackets '()[]{}' are balanced.\ndef is_valid(s):\n    # Write your code here\n    pass\n\nprint(is_valid("({[]})"))`,
      cpp: `// Problem: Check if brackets '()[]{}' are balanced.\n#include <iostream>\n#include <stack>\nusing namespace std;\n\nint main() {\n    string s = "({[]})";\n    // Write your code here\n    return 0;\n}`,
      java: `// Problem: Check if brackets '()[]{}' are balanced.\npublic class Main {\n    public static void main(String[] args) {\n        String s = "({[]})";\n        // Write your code here\n    }\n}`,
    },
  },
  binarySearch: {
    title: "3. Binary Search (O(log n))",
    code: {
      javascript: `// Problem: Return index of target in sorted array, or -1.\nfunction search(nums, target) {\n    // Write your code here\n}\n\nconsole.log(search([-1, 0, 3, 5, 9, 12], 9));`,
      python: `# Problem: Return index of target in sorted array, or -1.\ndef search(nums, target):\n    # Write your code here\n    pass\n\nprint(search([-1, 0, 3, 5, 9, 12], 9))`,
      cpp: `// Problem: Return index of target in sorted array, or -1.\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {-1, 0, 3, 5, 9, 12};\n    int target = 9;\n    // Write your code here\n    return 0;\n}`,
      java: `// Problem: Return index of target in sorted array, or -1.\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {-1, 0, 3, 5, 9, 12};\n        int target = 9;\n        // Write your code here\n    }\n}`,
    },
  },
};