/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    let i =sum=0;
    let max=nums[0];
    for(i;i<nums.length;i++){
        sum=sum+nums[i];
        if(sum>max){
            max=sum;
        }
        if(sum<0){
            sum=0
        }
    }
    return max;
};