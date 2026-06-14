/***

As Ersa is learning now, she wants to explore more and more. Tell Ersa to generate a multiplication table for number 5

 */


/*programming hero*/
// Define the number we want the multiplication table for
const number = 5;

// Create a loop that runs from 1 to 10
for (let i = 1; i <= 10; i++) {
    // Calculate the result
    const result = number * i;
    
    // Print the result to the console
    console.log(`${number} x ${i} = ${result}`);
}