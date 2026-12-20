class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let majorityCount=0;
        let majorityIndex=0;
        let map = new Map();
        for(let i=0;i<nums.length;i++){
            let newFrequency = (map.get(nums[i]) || 0 ) + 1;
            map.set(nums[i], newFrequency);
            if(newFrequency > majorityCount){
                majorityCount = newFrequency;
                majorityIndex = i;
            }
        }
        return nums[majorityIndex];
    }
}
