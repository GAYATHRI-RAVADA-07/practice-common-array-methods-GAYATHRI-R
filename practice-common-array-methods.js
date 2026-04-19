let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

console.log("Total drinks:", drinks.length)  //No.of drinks
console.log("Total pastries:", pastries.length)  //No.of pastries

// Combination 1: first drink and last pastry
console.log("Your Order:", drinks[0] + " and " + pastries[2]);

// Combination 2: second drink and second pastry
console.log("Your Order:", drinks[1] + " and " + pastries[1]);

// Combination 3: third drink and first pastry
console.log("Your Order:", drinks[2] + " and " + pastries[0]);

//Store index in variables
let drinksIndex = 2;
let pastriesIndex = 1

// Access using variables
console.log("Your Order:", drinks[drinksIndex] + " and " + pastries[pastriesIndex]);

// Another combination
drinksIndex = 0;
pastriesIndex = 2;
console.log("Your Order:", drinks[drinksIndex] + " and " + pastries[pastriesIndex]);

// Third combination
drinksIndex = 1;
pastriesIndex = 0;
console.log("Your Order:", drinks[drinksIndex] + " and " + pastries[pastriesIndex]);

//using for loop
for(let i = 0; i < drinks.length ; i++ ){
    console.log(drinks[i]);
}

// Add new drink dynamically
drinks.push("flat white");

// Log updated number of drinks
console.log("Total drinks:", drinks.length);

// Declare variables for indexes
drinksIndex = 3;   // flat white (newly added)
pastriesIndex = 2;  // Bagel

// Log selected order dynamically
console.log("Your Order:", drinks[drinksIndex] + " and " + pastries[pastriesIndex]);