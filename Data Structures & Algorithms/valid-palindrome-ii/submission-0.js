// Helper: checks if s is a palindrome strictly between left and right indices
function isPalindromeRange(s, left, right) {
    while (left < right) {
        if (s[left] !== s[right]) {
            return false; // Found a second mismatch, so 1 deletion wasn't enough
        }
        left++;
        right--;
    }
    return true; // All remaining characters matched
}

class Solution {
    validPalindrome(s) {
        let left = 0;
        let right = s.length - 1;

        while (left < right) {
            // If characters don't match, we MUST use our 1 allowed deletion here
            if (s[left] !== s[right]) {
                // Option 1: skip left char (left + 1)
                // Option 2: skip right char (right - 1)
                return isPalindromeRange(s, left + 1, right) ||
                    isPalindromeRange(s, left, right - 1);
            }
            // Characters matched, keep moving inward
            left++;
            right--;
        }

        // Loop finished with 0 mismatches (it was already a valid palindrome)
        return true;
    }
}
