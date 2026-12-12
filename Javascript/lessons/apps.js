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