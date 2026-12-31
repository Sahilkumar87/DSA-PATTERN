/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    let x = [-1, 1, 0, 0];
    let y = [0, 0, -1, 1];


    function valid(i, j, n, m){
        if(i < 0 || i>=n || j<0 || j>=m)
        return false;
        return true;
    }

    function dfs(a, n, m, i, j, vis){
        vis[i][j] = 1;
        for(let k = 0; k<4; k++){
            let row = i + x[k];
            let col = j + y[k];
            if(valid(row, col, n, m) && grid[row][col] === '1' && vis[row][col] === 0)
            dfs(a, n, m, row, col, vis);
        }
        return;

    }
    let n = grid.length;
    let m = grid[0].length;
    let res = 0;
    let vis = new Array(n);
    for(let i = 0; i<n; i++){
        let t = new Array(m).fill(0);
        vis[i] = t;
    }

    for(let i = 0; i<n; i++){
        for(let j = 0; j<m; j++){
            if(grid[i][j] === '1' && vis[i][j] === 0){
                dfs(grid, n, m, i, j, vis);
                res++
            }
        }
    }
    return res;
    
};