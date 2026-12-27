/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function(inorder, postorder) {
    let f = {};
    let idx = postorder.length-1;

    for(let i = 0; i<inorder.length; i++)
    f[inorder[i]] = i;

    return fun(0, inorder.length-1);


    function fun(low, high){
        if(low > high)
        return null;

        let node = new TreeNode(postorder[idx]);
        idx--;
        let id = f[node.val];
        node.right = fun(id+1, high);
        node.left = fun(low, id-1);
        return node;
    }
    
    
};