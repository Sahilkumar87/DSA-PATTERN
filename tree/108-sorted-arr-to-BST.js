/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function(nums) {
    function fun(nums, low, high){
        if(low > high)
        return null;

        let mid = Math.floor((low+high)/2);
        let node = new TreeNode(nums[mid]);

        node.left = fun(nums, low, mid-1);
        node.right = fun(nums, mid+1, high);

        return node;
    }
    return fun(nums, 0, nums.length-1);
};