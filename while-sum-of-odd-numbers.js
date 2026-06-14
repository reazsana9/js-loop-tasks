

/***

Subtask-1:

Display sum of all the odd numbers from 81 to 131.

 */
let oddSum = 0;
for (let i = 81; i <= 131; i++) {
    if (i % 2 !== 0) {
        oddSum += i;
    }
}
console.log("Sum of odd numbers from 81 to 131 is:", oddSum);
/***

Subtask-2:

Display sum of all the even numbers from 206 to 311.

 */

/*programming hero*/
let evenSum = 0;
for (let i = 206; i <= 311; i++) {
    if (i % 2 === 0) {
        evenSum += i;
    }
}
console.log("Sum of even numbers from 206 to 311 is:", evenSum);