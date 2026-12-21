/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function(root, p, q) {
    let ans = null;
    function fun(root, p, q){
        if(root == null)
        return;
        if(root == p || root === q){
            ans = root;
            return;
        }
        if(root.val<p.val)
        fun(root.right, p, q);
        else if(root.val > q.val)
        fun(root.left, p, q);
        else{
            ans = root;
            return;
        }
    }
    if(p.val < q.val)
    fun(root, p, q);
    else
    fun(root, q, p);
    return ans;
    
};