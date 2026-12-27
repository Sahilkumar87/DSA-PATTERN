/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function(preorder, inorder) {
    let f = {};
    let idx = 0;
    for(let i = 0; i<inorder.length; i++)
    f[inorder[i]] = i;
    return fun(preorder, 0, inorder.length -1);

    function fun(preo, low, high){
        if(low > high)
        return null;
        let node = new TreeNode(preo[idx]);
        idx++;
        let id = f[node.val];
        node.left = fun(preo, low, id-1);
        node.right = fun(preo, id+1, high);
        return node;
    }
};