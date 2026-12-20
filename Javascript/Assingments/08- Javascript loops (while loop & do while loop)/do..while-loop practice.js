//Write a do...while loop that prints numbers from 1 to 10.
let i=1;
do{
  console.log(i)
  i++;
} while(i<=10);

console.log("=============")

// Write a do...while loop that prints numbers from 10 down to 1.
let k = 10;

do {
    console.log(k);
    k--;
} while (k >= 1);
console.log("=============")

// Write a do...while loop that prints "Welcome to JavaScript" five times.
let j=1;
do{
  console.log("Welcome to JavaScript")
  j++;
} while(j<=5);

console.log("=============")

//Write a program that asks the user to enter a number between 1 and 10 and keeps asking until the number is valid.
// let validNumber= Number(prompt("Enter a number between 1-10"))
// do{
//   validNumber= Number(prompt("Enter a number between 1-10"))
// } while(validNumber<0 || validNumber>10)
// console.log("Acces granted");

console.log("=============")

// Write a do...while loop that calculates the total of numbers from 1 to 50.
let total=0;
let number=1;
do {
  total=total+number;
   number++;
} while(number<=50);
console.log("Total Numbers between 1-50 is ", total);

console.log("=============")


//Create an array of five numbers and use a do...while loop to display each number.
let numbers=[10, 20, 30, 40, 50];
let n=0;
do{
  console.log(numbers[n]);
  n++;
} while (n<=numbers.length)

  console.log("=============")


//Write a program that displays a menu with three options and repeats until the user chooses to exit.
do{
  choice=prompt("EVC plus\n 1. Itus haraagaaga\n 2. kaarka hadalka\n 3. Uwareeji Evc plus\n 4. Exit");
  console.log("You chose option" , choice)
} while(choice!=4)
  console.log("Macsalaama");

  let x = 20;


