/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function(n) {
    let res = []

    function fun(curr, open, close){
        if(open === n && close === n){
            res.push(curr);
            return;
        }
        if(open<n){
            fun(curr + "(", open+1, close);
        }
        if(close<open){
            fun(curr + ")", open , close+1);
        }
        
    }   
        fun("", 0, 0);
        return res;

    
};