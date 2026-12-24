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
var diameterOfBinaryTree = function(root) {
    let res = 0;
    function fun(root){
        if(root === null)
        return 0;

        let left = fun(root.left);
        let right = fun(root.right);

        let sum = left + right;

        res = Math.max(res, sum);
        return 1+(Math.max(left, right));
    }
    fun(root);
    return res;
    
};