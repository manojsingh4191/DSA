/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    let left = [];
    let right = [];
    let ans = 0;
    let maxLeft = 0;
    let maxRight = 0;
    for(let i=0;i<height.length;i++){
        if(maxLeft <height[i]){
            maxLeft = height[i];
        }
        left[i]=maxLeft;
    }
    for(let i=height.length-1;i>=0;i--){
        if(maxRight <height[i]){
            maxRight = height[i];
        }
        right[i]=maxRight;
    }
    for(let i=0;i<height.length;i++){
        ans =ans+(Math.min(left[i],right[i])-height[i]);
    }
    return ans;
};