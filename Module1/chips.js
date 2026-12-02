// let str = 'chips';
// let s = 'chsips';

// let ans = 0;
// let move = 0;

// for( let i = 0, j= 0; j < s.length; j++ ) {
//     if (s[j] !== str[i])
//     {
//         move++ ;
//     }
//    i++ ;
//    if(s[j]==str[i % 5]){
//     return move;
//    }

// }

// let n = s.length;
// let ans = 0;
// let ch = "chips";
// for (let i=0, j=0; j<n; j++){
//     if (ch[i] !==str)
//     {

//     }
// }



// let keyarr = path.split('.');
// console.log(keyarr);

// for(let x of keyarr){
//     if(!obj[x]) return undefined;
//     obj= obj [x];
// }
function minMoves(S) {
   let str = "chips";
    let moves = 0;

    for (let i = 0; i < S.length; i++)
     {
        if (S[i] !== str[i % 5])
         {
            
         moves++;
        }
    }
    return moves;
 }