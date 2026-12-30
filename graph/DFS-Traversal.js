class Solution {

    /**
     * @param {number[][]} adj
     * @returns {number[]}
     */
     
    fun(adj, node, res, vis) {
        res.push(node);
        vis[node] = true;
        for(let i = 0; i<adj[node].length; i++){
            let neighbour = adj[node][i];
            if(vis[neighbour] === false)
            this.fun(adj, neighbour, res, vis);
        }
        return;
    }
    dfs(adj) {
        // code here
        let n = adj.length;
        let res = [];
        let vis = new Array(n).fill(false);
        this.fun(adj, 0, res, vis);
        return res;
        
    }
}