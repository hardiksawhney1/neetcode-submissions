class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const SortedNums = nums.sort((a, b) => a-b);
        let ans = false;
        SortedNums.forEach((item, index) => {
            if(item === SortedNums.at(index+1)){
                ans = true;
                return;
            }
        })
        return ans;
    }
}

// class Solution {
//     public boolean hasDuplicate(int[] nums) {
//         int sortedNums[numslength] = Arrays.sort(nums);
//         for(int i=0;i<nums.length-1;i++){
//             if(sortedNums[i] == sortedNums[i+1]) return true;
//         }
//         return false;
//     }
// }
