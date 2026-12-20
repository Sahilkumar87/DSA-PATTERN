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
 * @param {number} val
 * @return {TreeNode}
 */
var searchBST = function(root, val) {
    let ans = null;
    function fun(root, val){
        if(root === null)
        return;
        if(root.val === val){
            ans = root;
            return;
        }
        if(root.val > val)
        fun(root.left, val);
        else
        fun(root.right, val);
        return;
    }
    fun(root, val);
    return ans;
    
};