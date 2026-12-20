// //  A while loop that prints numbers from 1 to 20.
let i = 1;
while (i <= 20) {
  console.log(i);
  i++;
}


// //A while loop that prints even numbers from 2 to 30.
let j = 2;
while (j <= 30) {
  console.log(j);
  j += 2;
}

// // A while loop that prints numbers from 10 down to 1.
let k = 10;
while (k >= 1) {
  console.log(k);
  k--;
}

// // A while loop that calculates the total of numbers from 1 to 100.
let l = 1;
let total = 0;
while (l <= 100) {
  total += l;
  l++;
}
console.log(total);

//Create an array of five student names and use a while loop to display each name.
let studentNames = ["Ahmed", "Bashir", "Cali", "Mohamed", "Muse"];
let m = 0;
while (m < studentNames.length) {
  console.log(studentNames[m]);
  m++;
}

// //Use a while loop and an if statement to print numbers from 1 to 30 that are divisible by 3.
let n = 1;
while (n <= 30) {
  if (n % 3 === 0) {
    console.log(n);
  }
  n++;
}

// //Write a program that keeps asking the user to enter a number until the user enters a positive number.

let number=Number(prompt("Enter a positive number"))
while(number<0){
  number=number=Number(prompt("Enter a positive number"))
}
console.log("Access granted")
