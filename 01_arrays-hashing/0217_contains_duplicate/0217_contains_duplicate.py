# Problem: 0217 - Contains Duplicate
# Difficulty: Easy
# Topic: Arrays & Hashing
# Neetcode URL: https://neetcode.io/problems/duplicate-integer
# Leetcode URL: https://leetcode.com/problems/contains-duplicate

class Solution:
    def hasDuplicate(self, nums: list[int]) -> bool:
        seen = set()
        for num in nums:
            if num in seen:
                return True
            seen.add(num)
        return False


# Tests
if __name__ == "__main__":
    s = Solution()
    assert s.hasDuplicate([1, 2, 3, 3]) == True
    assert s.hasDuplicate([1, 2, 3, 4]) == False
    assert s.hasDuplicate([]) == False
    assert s.hasDuplicate([1]) == False
    print("All tests passed")
