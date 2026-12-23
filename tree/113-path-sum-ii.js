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
 * @return {number[][]}
 */
var pathSum = function(root, targetSum) {
    let res = [];
    let dairy = [];
    function fun(node, sum){
        if(node === null)
        return;
        sum = sum + node.val;
        dairy.push(node.val);
        if(node.left === null && node.right === null){
            if(sum === targetSum)
            res.push([...dairy]);
            dairy.pop();
            return;
        }
        fun(node.left, sum);
        fun(node.right, sum);
        dairy.pop();
        return;

    }
    fun(root, 0);
    return res;
};