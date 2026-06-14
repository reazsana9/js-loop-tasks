/***

Implement a countdown timer that counts down from 21 to 15.

 */


/*programming hero*/
let count = 21; // Starting point
const target = 15; // Ending point

const timer = setInterval(() => {
  console.log(count);

  if (count === target) {
    clearInterval(timer); // Stops the timer
    console.log("Countdown finished!");
  }

  count--; // Decreases the number by 1
}, 1000); // 1000ms = 1 second