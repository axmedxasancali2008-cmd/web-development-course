// Creating an object
let event={
  title: "Enviromental care",
  data: "12/12/2026",
  gusts: ["Ahmed", "Mohamed" , "ALi"]
}
console.log(event)


// Reading an object (dot notation & bracket notation)
let student={
  firstName: "Ahmed",
  lastName: "Hassan",
  email: "ahmed34@gmail.com"
}
console.log(student.firstName)
console.log(student["lastName"])


//Updating object properties
let phone = {
  brand: "Samsung A17",
  model: "SM004517",
  price: 160,
}
delete phone.model;
console.log(phone)

// Nested objects an Arrays
const restaurant = {
 name: "Delish restaurant",
 address: {
  street: "darkenley road",
  town: "mogadishu"
 },
 openingDays: ["Monday", "friday", "sunday"]
};
console.log(restaurant.address.town)
console.log(restaurant.openingDays[1])
