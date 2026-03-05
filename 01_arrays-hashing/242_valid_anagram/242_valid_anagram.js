// Problem: 242. Valid Anagram
// Difficulty: Easy
// Topic: Arrays & Hashing
// Neetcode URL: https://neetcode.io/problems/is-anagram
// Leetcode URL: https://leetcode.com/problems/valid-anagram

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
    if (s.length !== t.length) {
        return false;
    }
    
    let sortedS = s.split('').sort().join();
    let sortedT = t.split('').sort().join();

    return sortedS === sortedT
};

console.log(isAnagram('racecar', 'carrace'));
console.log(isAnagram('jar', 'jam'));
console.log("All tests passed");
