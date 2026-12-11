/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function(candidates, target) {
    function fun(a, n, idx, dairy, res, sum, target){
        if(idx == n){
            if(sum === target)
            res.push([...dairy]); // spread operator destructuring kiya h 
            return;
        }
        fun(a, n, idx+1, dairy, res, sum, target)

        if(a[idx]+sum <= target){
            dairy.push(a[idx]);
            sum += a[idx];
            fun(a, n, idx, dairy, res, sum, target)
            dairy.pop();
            sum = sum - a[idx];
        }

// steak maintain


        return;
    }

    let n = candidates.length;
    let sum = 0;
    let idx = 0;
    let dairy = [];
    let res = [];
    fun(candidates, n, idx, dairy, res,sum, target);
    return res;

    

    
    
};