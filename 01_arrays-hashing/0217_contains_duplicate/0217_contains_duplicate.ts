// Problem: 0217 - Contains Duplicate
// Difficulty: Easy
// Topic: Arrays & Hashing
// URL: https://leetcode.com/problems/contains-duplicate/
// Leetcode URL: https://leetcode.com/problems/contains-duplicate

function hasDuplicate(nums: number[]): boolean {
    const seen = new Set<number>();
    for (const num of nums) {
        if (seen.has(num)) return true;
        seen.add(num);
    }
    return false;
}

// Tests
console.assert(hasDuplicate([1, 2, 3, 3]) === true);
console.assert(hasDuplicate([1, 2, 3, 4]) === false);
console.assert(hasDuplicate([]) === false);
console.assert(hasDuplicate([1]) === false);
console.log("All tests passed");