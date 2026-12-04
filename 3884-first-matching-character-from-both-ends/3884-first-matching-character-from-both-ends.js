
    /**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    let i = 0;
    let j = s.length-1;
    while(i<=j){
        if(s.charAt(i) == s.charAt(j)){
            return i;
        }
        i++;
        j--;
    }
    return -1;
};
