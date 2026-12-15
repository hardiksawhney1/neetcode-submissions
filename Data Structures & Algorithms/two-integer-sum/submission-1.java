class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> map = new HashMap<>();
        int[] ans = new int[2];
        for(int i=0;i<nums.length;i++){
            int diff = target - nums[i];
            if(map.containsKey(diff)){
                int index = map.get(diff);
                ans[0] = Math.min(i, index);
                ans[1] = Math.max(i, index);
                return ans;
            }
            else{
                map.put(nums[i], i);
            }
        }
        return ans;
    }
}
