/*
display odd number from 55 to 85 and skip the numbers divisible by 5.
*/
for (let i = 55; i <= 85; i++) {
  // Check if the number is odd AND not divisible by 5
  if (i % 2 !== 0 && i % 5 !== 0) {
    console.log(i);
  }
}