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
 * @return {number}
 */
var sumNumbers = function(root) {
    let res = 0;
    function fun(root, sum){
        if(root === null)
        return;
        sum = sum*10 + root.val;
        if(root.left === null && root.right === null){
            res += sum;
            return;
        }
        fun(root.left, sum);
        fun(root.right, sum);
        return res;
    }
    fun(root, 0);
    return res;
    
};