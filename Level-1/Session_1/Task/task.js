/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";


// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "maadi";

console.log(typeof(hungerLevel));
console.log(typeof(isPizzaHot));
console.log(typeof(deliveryAddress));


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let orderTotal ="85";
let tip = 15;

//console.log(Number(orderTotal)+tip);
console.log(Number(orderTotal)+tip+Number(isPizzaHot));


// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill = Number(orderTotal) + tip;
console.log(totalBill);

let minutesWaiting = 45+15;
console.log(minutesWaiting);

if(minutesWaiting%2==0){
    console.log("Its even");
}else{
    console.log("Its false");
}

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

let n= 2+3*4-1;
//expexted to be 13
console.log(n);

let m = (2+3)*(4-1);
//expected to be 15
console.log(m);



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if(isPizzaHot==true && hungerLevel>7){
    console.log("OPEN THE DOOR AND SPRINT");
}else if (hungerLevel<=7 && hungerLevel>=5){
    console.log("Walk, you have dignity");
}else{
    console.log("Order sushi next time");
}

// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

console.log(hungerLevel>5);
//"hungerLevel>5" checks the value of it whether its bigger than 5 or not and given that it prints out whether its true or false 

if(hungerLevel>5){
    console.log("Its bigger than 5");
}
//`if (hungerLevel > 5) { ... }` checks if hungerLevel is bigger than 5 and prints out a statement i create given the result of the condition


// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));


// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`${studentName} ordered a ${pizzaFlavor} pizza and their total bill is ${totalBill} EGP, theyre waiting for ${minutesWaiting} minutes`)



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppings = ["pepperoni", "onion", "bell peppers"];
let order= {"customer": "Ahmed", "flavor": "margherita", "isDelivered": false};


// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

//calculatetotal function adds the tip to the price
function calculateTotal(price, tip){
    return price+tip;
}

const calculateTotals= (price, tip) =>{
    return price+tip;
} 

console.log(calculateTotal(150,20));
console.log(calculateTotals(150,20));


// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for(let i=0; i<stops.length;i++){

    console.log("Delivering to " , stops[i],"....");
    if(stops[i]== "Ahmed"){
        order.isDelivered= true;
        break;
    }
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
