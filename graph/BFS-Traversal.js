class Solution {
    /**
     * @param {number[][]} adj
     * @returns {number[]}
     */
     
 
    bfs(adj) {
        // code here
        let n = adj.length;
        let res = [];
        let vis = new Array(n).fill(false);
        let q = [];
        q.push(0);
        vis[0] = true;
        while(q.length > 0){
            let node = q.shift();
            res.push(node);
            for(let i = 0; i<adj[node].length; i++){
                let neighbour = adj[node][i];
                if(vis[neighbour] === false){
                    q.push(neighbour);
                    vis[neighbour] = true;
                }
            }
        }
        return res;
    }
}