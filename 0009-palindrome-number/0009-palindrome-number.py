class Solution(object):
    def isPalindrome(self, x):
        """
        :type x: int
        :rtype: bool
        """
        # Negative numbers cannot be palindromes.
        # Also, if the last digit is 0, the first digit must be 0 (only 0 itself satisfies this).
        if x < 0 or (x % 10 == 0 and x != 0):
            return False
            
        reversed_half = 0
        while x > reversed_half:
            # Get the last digit of x and add it to the reversed half
            reversed_half = (reversed_half * 10) + (x % 10)
            # Remove the last digit from x
            x //= 10
            
        # For even length numbers (e.g., 1221), x will equal reversed_half (12 == 12)
        # For odd length numbers (e.g., 121), x will be 1 and reversed_half will be 12.
        # We can get rid of the middle digit by doing reversed_half // 10.
        return x == reversed_half or x == reversed_half // 10
        
        