/**
 * @param {string} digits
 * @return {string[]}
 */
var letterCombinations = function(digits) {
    if(digits.length === 0)
    return [];
    const map = {
        '2': "abc", '3': "def", '4': "ghi", '5': "jkl",
        '6': "mno", '7': "pqrs", '8': "tuv", '9': "wxyz"
        };

        
        let n = digits.length;
        let dairy = [];
        let res = [];

    function fun(idx){
        // let f = new Map();
        // f.set('2', "abc");
        // f.set('3', "def");
        // f.set('4', "ghi");
        // f.set('5', "jkl");
        // f.set('6', "mno");
        // f.set('7',"pqrs");
        // f.set('8', "tuv");
        // f.set('9',  "wxyz");
        


        if(idx === n){
            res.push(dairy.join(''));
            return;
        }


        let choice = map[digits[idx]];

        for(let j = 0; j<choice.length; j++){
            dairy.push(choice[j]);
            fun(idx+1); // sirf index ko badhaya hai
            dairy.pop();
        }
        return;
    }

    
    fun(0);
    return res;
    
};