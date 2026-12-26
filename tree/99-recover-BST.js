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
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function(root) {
    let prev = null;
    let g1First = null;
    let g1Second = null;
    let g2First = null;
    let g2Second = null;
    let g = 0;

    function fun(root){
        if(root === null)
        return;
        fun(root.left);
         if (prev !== null && root.val < prev.val) {
            if (g === 0) {
                g1First = prev;
                g1Second = root;
            } else {
                g2First = prev;
                g2Second = root;
            }
            g++;
        }
        prev = root;
        fun(root.right);
    }

    fun(root);
    if(g === 1)
    [g1First.val, g1Second.val] = [g1Second.val, g1First.val];
    else{
        [g1First.val, g2Second.val] = [g2Second.val, g1First.val];
    }
   
    
};