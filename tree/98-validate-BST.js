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
 * @return {boolean}
 */
var isValidBST = function(root) {
    let prev = null;
    let ans = true;

    function fun(root){
        if(root === null)
        return;
        fun(root.left);
        if(prev === null)
        prev = root;
        else{
            if(root.val <= prev.val)
            ans = false;
            prev = root;
        }
        fun(root.right);
    }
    fun(root);
    return ans;
    
};