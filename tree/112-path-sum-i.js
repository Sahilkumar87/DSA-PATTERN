/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {boolean}
 */
var hasPathSum = function(root, targetSum) {
    let res = false;
    function fun(root, sum, t){
        if(root === null)
        return;

        sum = sum + root.val;
        if(root.left === null && root.right === null){
            if(sum === t)
            res = true;
            return;
        }
        fun(root.left, sum, t);
        fun(root.right, sum, t);
        return res;
    }

    fun(root, 0, targetSum);
    return res;
};