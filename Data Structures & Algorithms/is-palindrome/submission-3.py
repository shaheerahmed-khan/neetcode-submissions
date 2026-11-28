class Solution:
    def isPalindrome(self, s: str) -> bool:
        filtered = re.sub(r'[^a-z0-9]','',s.lower())
        if(filtered[::-1] == filtered):
            return True
        return False