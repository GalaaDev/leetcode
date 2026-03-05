// Problem: 0217 - Contains Duplicate
// Difficulty: Easy
// Topic: Arrays & Hashing
// Neetcode URL: https://neetcode.io/problems/duplicate-integer
// Leetcode URL: https://leetcode.com/problems/contains-duplicate

import java.util.HashSet;

class Solution {
    public boolean hasDuplicate(int[] nums) {
        HashSet<Integer> seen = new HashSet<>();
        for (int num : nums) {
            if (seen.contains(num)) return true;
            seen.add(num);
        }
        return false;
    }
}

// Tests
class Main {
    public static void main(String[] args) {
        Solution s = new Solution();
        assert s.hasDuplicate(new int[]{1, 2, 3, 3}) == true;
        assert s.hasDuplicate(new int[]{1, 2, 3, 4}) == false;
        assert s.hasDuplicate(new int[]{}) == false;
        assert s.hasDuplicate(new int[]{1}) == false;
        System.out.println("All tests passed");
    }
}
