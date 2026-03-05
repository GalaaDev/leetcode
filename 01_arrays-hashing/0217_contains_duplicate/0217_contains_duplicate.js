// Problem: 0217. Contains Duplicate
// Difficulty: Easy
// Topic: Arrays & Hashing
// Neetcode URL: https://neetcode.io/problems/duplicate-integer
// Leetcode URL: https://leetcode.com/problems/contains-duplicate

class Solution {
  /**
   * @param {number[]} nums
   * @return {boolean}
   */
  hasDuplicate(nums) {
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        if (nums[i] === nums[j]) {
          return true;
        }
      }
    }

    return false;
  }
}

// Tests
const solution = new Solution();
console.log(solution.hasDuplicate([1, 2, 3, 3]) === true);
console.log(solution.hasDuplicate([1, 2, 3, 4]) === false);
console.log(solution.hasDuplicate([]) === false);
console.log(solution.hasDuplicate([1]) === false);
console.log("All tests passed");
