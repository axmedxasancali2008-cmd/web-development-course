// let scores=[17, 89, 57, 78, 68, 92, 56, 99 ];
// let target= 68;
// for (let i=0; i<scores.length; i++){
//     console.log(scores[i])
//     if (scores[i]==target) {
//         console.log("found 68 at index" + i)
//         break;
//     }
// }

// for (let i=1; i<=10; i++) {
//     if (i==3){
//         continue;
//     }
//     console.log(i)
// }

// let name=prompt("Enter your name")
// function Welcome(name){
//     console.log(" Welcome " + name + " to Zamzam university"  )
// }

// Welcome(name);

// let StudentData={
//     firstname: "Abdirahman",
//     lastname: "Mohamed",
//     Email: "abdirahman.mohamed@example.com"
// }

// console.log(StudentData.firstname)
// console.log(StudentData.lastname)
// console.log(StudentData.Email)

// let title=prompt("Enter the movie title")
// let showtime=prompt("Enter the showtime")
// function movieTicket(title, showtime) {
//     console.log("====Movie Ticket confirmation====");
//     console.log("Movie Title: " + title);
//     console.log("Showtime: " + showtime);
// }
// movieTicket(title, showtime);

// let distance=prompt("Enter the delivery distance in km")
// function calculateDeliveryCost(distance) {
//     return distance * 2;
// }
// let totalCost = calculateDeliveryCost(distance);
// console.log("Delivery cost for " + distance + " km: $" + totalCost);

// let distance=prompt("Enter the delivery distance in km")
// function calculateDeliveryCost(distance) {
//     console.log(distance * 2)
// }

// let x= calculateDeliveryCost(distance);
// console.log(x+5);


// for(let i=1; i<=3; i++ ){
//     for(let j=1; j<=5; j++){
//         console.log( "outer" , i , "inner",j)
//     }
// }

// let love=""
// for (let i=1; i<=4; i++){
//     for(let j=1; j<=4; j++){
//         love+="❤️ "
        
//     }
//      love+="\n"
// }

// console.log(love)


// for (let i=1; i<=5; i++){
//     for(let j=1; j<=10; j++){
//         console.log(i+"x" + j + "=" + (i*j) )
//     }
//     console.log("\n")
// }

// let students = ["Ahmed","mohamed", "Ali" , "Omar", "Nor" ]
// for(let i=0; i<students.length; i++){
//     console.log(students[i])
// }

// let total=0;
// let numbers=[1, 1, 1, 1, 1];
// for (let i=1; i<=5; i++){
//     total+=numbers[i];
    
// }

// console.log(total)

// let a=5;
// for(let i=1; i<10; i++){
//     a=a+5;
// }

// console.log("a10=",a)


// let subjects=[];

// let subjectNumber=Number(prompt("How many subjects do you take this semester"))
// for(let i=0; i<subjectNumber; i++){
//     let subject=prompt("Ener subject" + (i+1))
//     subjects.push(subject)
// }

// for(let i=0; i<subjects.length; i++){
//     console.log(subjects[i])
// }

// for (let student=1; student<30; student++){
//     console.log("calling student ",student)
// }

// for(let i=0; i<=10; i+=2){
//     console.log(i)
// }

// let total=0;
// for(let i=1; i<=5; i++){
//     total= total + i
// }

// console.log(total)

// let a=5;
// for(let i=1; i<20; i++){
//     a= a+5;

// }
// console.log("a20= ",a)

// for(let Class=1; Class<=3; Class++){
//     for(let student=1; student<=10; student++){
//         console.log("Class room",Class, "Student", student)
//     }

//     console.log("\n")
// }

// let i=1;
// while(i<=5){
//     console.log("Hello")
//     i++
// }

// let n=1;
// while(n<=100){
//     console.log(n)
//     n++
// }

// let x=100;
// while(x>=1){
//     console.log(x)
//     x--
// }


// let savings=0;
// let month=0;
// let currancy= "dollars";
// while(savings<1000){
//     savings+=50;
//     month++;
//     console.log("Month:", month, ':', savings,currancy )

// }

// let mark=Number(prompt("Enter a valid mark between(90-100)"))
// while(mark<90 || mark>100){
//     mark=Number(prompt("invalid mark, please enter your mark, (90-100)."))
    
// }

// console.log("Your mark is:",mark)

// let i=1;
// while(i<=5){
//     console.log(i*2-1)
//     i++
// }

// let i=1;
// do {
//     console.log(i)
//     i++
// } while (i<=20);

// let Password;
// let choice;
// do {
//     Password= prompt("Enter your password")
//     console.log("Your selected option", choice)
// } while(choice!=4);
// console.log("Good night")

// let roomNumber=3;
// function myClass(){
  
//   console.log("your roomNumber is: " + roomNumber)
//   console.log(roomNumber)
// };

// myClass();
// console.log(roomNumber)

// function shout(text){
//   return text.toUpperCase();
// }

// let yell=shout;
// console.log(yell("hello"))
// console.log(shout("hello"))


// function sayHello(){
//   console.log("Hello")
// }

// function salaan(sayHello){
//   console.log("We are greating")
//   sayHello()
// }

// salaan(sayHello)


// function serve (type){
//   console.log("Coffee " + type + " is served")
// }

// function makeCoffee(type, callback){
//   console.log("Making coffee...")
//   callback(type)
// }

// makeCoffee(("coppucino"),serve)

// let number;
// let saving = 0;

// do {
//     number = Number(prompt("Add money to your saving acount"));
//     console.log("You Added: " + number)
//     saving = saving + number;
// } while (number !== 0);

// console.log("total money in your acount is:", saving);

// let found=false;
// let subjects=["JS", "PY" , "HTML", "CSS", "MATH"]
// let target="CsS";
// for(let i=0; i<subjects.length; i++){
//   if(subjects[i]===target){
//     console.log("found the target", target, "At index", i)
//     found=true;
//     break;
//   }
// }

// if(!found){
//   console.log("Target not found")
// }

// for (let i=1; i<=10; i++){
//   if(i==3){
//     continue;
//   }
//   console.log(i)
// }

// for (let i=1; i<=10; i++){
//   if(i%2!==1){
//     continue;
//   }
//   console.log(i)
// }
// let marks=prompt("Enter you marks")
// if (marks>=50){
//   console.log("Passed")
// } else {
//   console.log("fail")
// }

// marks>=50? console.log("passed"): console.log("fail")

// for(let i=1; i<5; i++){
//   console.log("hello")

// }

// function doTwice(times,action){
//   for(let i=1; i<=times; i++){
//     action(i);

//   }
// }

// doTwice(3,function(i){
//   console.log("Attempt Number "+i)
// })

// function checkAge(age,onAdult, onMinor){
//   if(age>=18){
//     onAdult();
//   }
//   else{
//     onMinor();
//   }
// }


// function onAdult (){
//   console.log("Congratulations: welcome to join us")
// }

// function onMinor (){
//   console.log("Sorry: you are young, you are not allowed")
// }

// checkAge(11,onAdult,onMinor)
// checkAge(20,onAdult,onMinor)

// setTimeout(()=> {
//   console.log("Ahmed Hassan Ali")
// }, 4000);


// let square1=function(n){
//   return n*n

// }


// let square2=(n)=>{
//   return n*n
// }


// let square3= n=> n*n;


// console.log(square3(6))
// console.log(square2(5))
// console.log(square1(4))

// let marks=Number(prompt("Enter the marks (1-100)"));
// while(marks<0 || marks>100){
//   marks=Number(prompt("Invalid mark, please try again"))
// }
// console.log("Your marks: ",marks)

// while loop
// let i=10;
// while(i<=5){
//   console.log("Hello from while")
//   i++
// }



// let age;
// do {
//   age=Number(prompt("Enter the age(1-100)"))
// } while (age<1 || age>100);
// console.log("Your age is : ", age)


// let i=-5;
// while(i>=10){
//   console.log(i)
//   i++;
// }

// let month=0;
// let saving=0;
// while(saving<500){
//   saving=saving+100;
//   month++;
//   console.log("Month ", month, saving+"dollars" )
// }









// let mark=Number(prompt("Enter a mark (1-100)"))
// while (mark<0 || mark>100){
//   mark=Number(prompt("invalid mark, Enter (0-1000"))
// }
// console.log("Your marks: ", mark)

// let i=1;
// while(i<=5){
//   console.log(i)

// }

// let i = 10;
// while (i <= 5) {
//     console.log("hhhhh");
//     i++;
// }

// let i = 10;
// do {
//     console.log("Hello from do...while");
//     i++;
// } while (i <= 5);

// let sum = 0;
// let number;
// do {
//     number = Number(prompt("Enter a number (0 to stop):"));
//     sum += number;
// } while (number !== 0);
// console.log("The sum of the numbers is:", sum);

//for loop
// for(let i=1; i<=10; i++){
//     console.log(i)
// }

// while loop
// let guestNumber=prompt("Guest Number between 1-10")
// while(guestNumber!=7){
//     guestNumber=prompt("Try again, Guest Number between 1-10")
// } 
// console.log("Congratulations, you passed")

// do.while loop
// do{
//     choice=prompt("==Menu==\n 1. view course\n 2. view attendance\n 3. view schedule\n 4. Exit")
//     console.log("you choosed option", choice)
// } while(choice!=4)
//     console.log("Macsalaama")

// for(let i=1; i<=10; i++){
//     if(i%2!==0){
//         continue;
//     }
//     console.log(i)
// }

// let marks = [50, 75, -10, 88, 100, 120];
// for(let i=0; i<=marks.length; i++){
//     if (marks[i]<0 || marks[i]>100){
//         continue;
//     }
//     console.log("Valid marks : ", marks[i])
// }

// let password = "12345";
// let guess = "";
// while (guess !== password) {
//     guess = prompt("Enter your password:");
//     console.log("Incorrect password. Try again.");
//      if (guess === password) {
//         console.log("Access granted.");
//         break;
//     }
// }

// let values = [5, -2, 8, 0, 12, -7, 15];
// let total=0;
// for(let i=0; i<values.length; i++){
//     if(values[i]<=0){
//         continue;
//     }
//     total=total+values[i]
// }
// console.log("Sum of positive numbers is: ", total)


//for loop
// for(let i=1; i<=10; i++){
//     console.log(i)
// }

// while loop
// let guestNumber=prompt("guest number between 1-10")
// while(guestNumber!=7){
//     guestNumber=prompt("Try again, guest number between 1-10")
// } 
// console.log("congrats, You passed")


// // do..while loop
// let choice;
// do{
//    choice=prompt("--menu--\n 1. View exams\n 2. View attendance\n 3. View schedule \n 4.Exit")
//     console.log("You selected option", choice)
// } while(choice!=4)
//     console.log("Macsalaama");


for(let i=1; i<=10; i++){
    if(i%2!==0){
        continue;
    }
    console.log(i)
}



// let marks = [50, 75, -10, 88, 100, 120];
// for(let i=0; i<marks.length; i++){
//     if(marks[i]<0 || marks[i]>100){
//         continue;
//     }
//     console.log(marks[i])
// }


// let sum=0;
// let values = [5, -2, 8, 0, 12, -7, 15];
// for(let i=0; i<values.length; i++){
//     if(values[i]<=0){
//         continue;
//     }
//    sum=sum+values[i];
// }

//  console.log("Sum of positive numbers is: ",sum )