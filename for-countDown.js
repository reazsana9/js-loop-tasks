/***

Implement a countdown timer that counts down from 81 to 65.

 */


/*programming hero*/
let count = 81;

const countdown = setInterval(() => {
  console.log(count);

  if (count === 65) {
    clearInterval(countdown);
    console.log("Countdown finished!");
  }

  count--;
}, 1000);