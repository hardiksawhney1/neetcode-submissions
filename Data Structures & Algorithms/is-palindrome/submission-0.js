class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let validString = s.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
        let reversed = validString.split("").reverse().join("");
        if(validString === reversed){
            return true;
        }
        return false;
    }
}
