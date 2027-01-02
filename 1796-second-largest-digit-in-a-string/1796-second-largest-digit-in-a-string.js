/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let fir = -1, sec = -1;
    for(const each of s){
        if(each >= '0' && each <= "9"){
            let num = Number(each);
            if (num > fir){
                sec = fir;
                fir = num; 
            }
            else if(sec < num && num < fir){
                sec = num;
            }
        }
    }
    return sec;
};