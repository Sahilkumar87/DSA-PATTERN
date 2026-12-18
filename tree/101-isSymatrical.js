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
var isSymmetric = function(root) {
    function fun(root1, root2){
        if(root1 === null && root2 === null)
        return true;
        if(root1 === null || root2 === null)
        return false;
        if(root1.val != root2.val)
        return false;

        let r1 = fun(root1.left, root2.right);
        let r2 = fun(root1.right, root2.left);

        if(r1 === true && r2 === true)
        return true;
        return false;
    }

    return fun(root.left, root.right);
    
};