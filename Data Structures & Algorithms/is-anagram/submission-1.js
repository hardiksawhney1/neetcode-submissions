class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;
        const first = t.split('').sort();
        const second = s.split('').sort();
        
        let ans = true;
        first.forEach((item, index)=>{
            if(item !== second.at(index)){
                ans = false;
                return;
            };
        })
        return ans;
    }
}
