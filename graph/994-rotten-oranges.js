/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function(grid) {
    let x = [1, -1, 0, 0];
    let y = [0, 0, -1, 1];
    function valid(i, j, n, m){
        if(i<0 || i>=n || j<0 || j>=m)
        return false;
        return true;
    }

    let n = grid.length;
    let m = grid[0].length;

    let q = [];
    let fresh = 0;
    let time = 0; 
    

    for(let i = 0; i<n; i++){
        for(let j = 0; j<m; j++){
            if(grid[i][j]===2){
                q.push([i, j]);
                grid[i][j] = -2;
            }
            else if(grid[i][j] === 1)
            fresh++;
         }
    }
    while(q.length > 0 && fresh > 0){
        time++;
        let s = q.length;
        while(s--){
            let [r, c] = q.shift();
            for(let k = 0; k<4; k++){
                let row = r + x[k];
                let col = c + y[k];
                if(valid(row, col, n, m) && grid[row][col] === 1){
                    q.push([row, col]);
                    grid[row][col] = -2;
                    fresh--
                }
            }
        }

    }

    if(fresh > 0)
    return -1;
    return time;
    
};