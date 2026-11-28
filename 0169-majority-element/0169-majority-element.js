/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let ans=nums[0];
    count = 1;
    for(let i = 1;i<nums.length;i++){
        if(ans == nums[i]){
            count++;
        }
        else{
            count--;
        }
        
        if(count == 0){
            ans = nums[i];
            count++;
        }
    }
    return ans;
};