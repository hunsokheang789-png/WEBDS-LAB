// Challenge 1
// function rectangle(width, height) {
//     if (width <= 0 || height <= 0) {
//         return;
//     }
//     let line = "";
//     for (let i = 0; i < height; i++) {
//         for (let j = 0; j < width; j++) {
//             line += "*";
//         }
//         line += '\n';
//     }
//     return line;
// }

// console.log(rectangle(3, 4));


// Challenge 2
// function reverse(array) {
//     for (let i = array.length-1; i>=0; i--){
//     console.log(array[i]);
//     }
// }
// let array = [14, 15, 16, 20];
// reverse(array);


//Challenge 3
// function Sum(array) {
//     let sum = 0;
//     for (let i = 0; i<array.length; i++){
//     sum += array[i];
//     }
//     return sum/array.length;
// }
// let array = [85, 90, 78, 92];
// console.log(Sum(array));

//Challenge 4
// function countChar(text, char) {
//     let count = 0;
//     for (let i = 0; i < text.length; i++){
//         if (text[i] == char) {
//             count++;
//         }
//     }
//     return count;
// }
// let text = "hello world";
// console.log(countChar(text, 'o'));

//Challenge 5
// function countSentence(text) {
//     let count = 1;
//     for (let i = 0; i < text.length; i++){
//         if (text[i+1] ==" ") {
//             count++;
//         }
//     }
//     return count;
// }
// let text = "this is the best day";
// console.log(countSentence(text));

// Challenge 6

function countVote(text) {
    let countA = 0;
    let countB = 0;
    let countC = 0;
    let winner;
    if (text.length === 0) {
        console.log("There is not yet vote.");
        return;
    }
    for (let i = 0; i < text.length; i++){
        if (text[i] == 'A') {
            countA++;
        }
        else if (text[i] == 'B') {
            countB++;
        } else {
            countC++;
        }
        if (countA > countB && countA > countC) {
            winner = 'A is the winner';
        } else if (countB > countA && countB > countC) {
            winner = 'B is the winner';
        } else if(countC>countA&&countC>countA){
            winner = 'C is the winner';
        } else if (countA === countB) {
            winner="A and B are both winners."
        } else if(countA === countC){
            winner="A and C are both winners."
        } else {
            winner="B and C are both winners."
        }
    }
    return winner;
}
let vote = [];
console.log(countVote(vote));