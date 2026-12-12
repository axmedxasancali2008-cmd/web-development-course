// ===for loop===
// A for loop that prints numbers from 1 to 20.
for (let i = 1; i <= 20; i++) {
  console.log(i);
}
console.log('\n')
console.log('\n')



// A for loop that prints even numbers from 2 to 30.
for (let j = 2; j <= 30; j += 2) {
  console.log(j);
}
console.log('\n')
console.log('\n')



// A for loop that prints "Welcome to JavaScript" ten times.
for (let k = 0; k < 10; k++) {
  console.log("Welcome to JavaScript");
}
console.log('\n')
console.log('\n')


//===Nested for loops===
// Use nested loops to print three rows, with four loves (❤️) in each row.
let love=""
for (let l=1; l<=3; l++){
    for(let j=1; j<=4; j++){
        love+="❤️ "
        
    }
     love+="\n"
}
console.log(love)
console.log('\n')
console.log('\n')



// Use nested loops to display the multiplication tables from 1 to 3, with each table showing multipliers from 1 to 5.
for (let m=1; m<=3; m++){
    for(let n=1; n<=5; n++){
        console.log(m+" x " + n + " = " + (m*n) )
    }
    console.log('\n')
}
console.log('\n')
console.log('\n')


// ===Loops with arrays===
//Create an array containing five student names and use a loop to display each name.
let students = ["Ahmed", "Mohamed", "Ali", "Omar", "Nor"];
for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}
console.log('\n')
console.log('\n')


// Create an array containing five numbers and use a loop to calculate their total.
let total = 0;
let numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}
console.log("The total is:", total);
console.log('\n')
console.log('\n')



// ===Loops with if statements===
// Use a loop and an if statement to print numbers from 1 to 30 that are divisible by 3.
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}
