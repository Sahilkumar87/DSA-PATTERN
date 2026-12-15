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
 * @return {number[][]}
 */
var zigzagLevelOrder = function(root) {
    if(!root)
    return [];

    let res = [];
    let q = [root];
    let lr = true;
    
    while(q.length > 0){
        let sz = q.length;
        let lvl = new Array(sz);

        for(let i = 0; i<sz; i++){
            let node = q.shift();
            let idx = lr ? i : sz - 1 - i;
            lvl[idx] = node.val;
            if(node.left)
            q.push(node.left);
            if(node.right)
            q.push(node.right);
        }
        res.push(lvl);
        lr = !lr;
    }


    


    return res;
};