// Question:1 Ask the user for their age. If the age is 18 or more, show an alert: "You are an adult.", else show: "You are a minor."
var age = prompt("Enter your age.");
if (age >= 18) {
    alert("You are an adult.");   
} else {
    alert("you are a minor.");
}

// Question:2 Ask the user to enter a number. If it's positive, log: "Positive number"; else log: "Not positive".
var number = prompt("enter your number");
if (number > 0) {
    console.log("It's positive number");
} else {
    console.log("It's negative number");
    
}

// Question: 3 Ask the user for a number. If it’s even, alert: "Even number"; else alert: "Odd number".
var num = prompt("Enter your number"); 
// Even number = 2, 4 , 6 , 8 10.....
if (num % 2 === 0) {    
    alert("Even number")
} else {
    alert("Odd number")
}

// Question: 4 Ask for a username. If the username is "admin", display "Welcome, admin!"; else display "Access denied."
var username2 = prompt("Enter your username");
if (username2 === "admin") {
    alert("Welcome, admin!");
} else {
    alert("Access denied.")
}

// Question: 5 Ask for two numbers. If they are equal, log "Both numbers are the same"; otherwise, log "The numbers are different".
var num3 = prompt("enter your first number");
var num4 = prompt("Enter your second number");

if (num3 === num4) {
    console.log("Both numbers are same.");
    
}else {
    console.log("The numbers are different.");
    
}

// Question: 6 Ask the user to enter two numbers. Check which one is larger and alert: "First is larger" or "Second is larger".
var num5 = prompt("Enter your first number");
var num6 = prompt("Enter your second number");
// first of all convert string into numbers 
num5 = Number(num5);
num6 = Number(num6);

if (num5 > num6){
    alert("First is larger.")
} else if (num6 > num5) {
    alert("Second is larger.")
}else {
    alert("Both are equals.")
}

// Question: 7 Ask for a number. If it's greater than 100, alert "Too big!", else alert "Within range".
var num7 = prompt("Enter your number");
num7 = Number(num7);
if (num7 > 100){
    alert("Too big!")
}else {
    alert("With in range.")
}

// Question: 8 Ask for a score. If it’s 50 or higher, log "You passed!", else log "You failed."
var score= prompt("Enter your score")
score = Number(score);
if (score >= 50) {
    alert("You passed!");
} else {
    alert("You failed.")
}

// Question: 9 Ask the user to enter a temperature. If it’s over 30, alert "It's hot!"; else alert "It's not hot."
var temperature = prompt("Enter your temperature");
temperature = Number(temperature);
if (temperature > 30) {
    alert("It's hot.")
} else {
    alert("It's not hot.")
}

// Question: 10 Ask the user to enter a number. If it's 0, alert "Zero"; if its not zero, alert "Not zero".
var num8 = prompt("Enter your number");
num8 = Number(num8)
if (num8 === 0){
    alert("Zero")
}else {
    alert("Not zero")
}

// Question: 11 Ask the user for their age. If it's 60 or more, log "You are a senior citizen.", else log "You are not a senior."
var age1 = prompt("Enter your age");
age1 = Number(age1);
if (age1 >= 60){
    console.log("You are a senior citizen.");
}else {
    console.log("You are not a senior.");
}

// Question: 12 Ask the user for their name. If the name is "Alice", alert "Hi, Alice!"; else alert "You're not Alice!"
var name1 = prompt("Enter your name");
if (name1 === "Alice"){
    alert("Hi, Alice!")
}else {
    alert("You're not Alice!")
}

// Question: 13 Ask the user for a password. If it matches "12345", log "Correct password"; else log "Wrong password".
var password = prompt("Enter your password");
password = Number(password);
if (password === 12345){
    console.log("Correct password");
}else {
    console.log("Wrong password");
    
}

// Question: 14 Ask the user for the current hour (0–23). If it’s less than 12, alert "Good morning!"; else alert "Good afternoon!"
var currenthour = prompt("Enter the current hour (0-23)");
currenthour = Number(currenthour);
if (currenthour < 12){
    alert("Good Morning!")
} else {
    alert("Good Afternoon!")
}

// Question: 15 Ask the user to enter a number. If it's divisible by 5, log "Divisible by 5"; else log "Not divisible by 5".
var num9 = prompt("Enter your number");
num9 = Number(num9);
if (num9 % 5 === 0) {
    console.log("Divisible by 5");
}else {
    console.log("Not divisible by 5");
}
// Question: 16 Ask the user if they want to play a game (yes/no). If they type "yes", alert "Let's play!"; else alert "Maybe next time!"
var game = prompt("Do you want to play a game? (yes/no)");
if (game === "yes"){
    alert("Let's play!")
}else {
    alert("Maybe next time!")
}
// Question: 17 Ask the user for a color. If the color is "blue", log "Cool choice!"; else log "Interesting color!"
var color = prompt("Enter your favourite color");
if (color === "blue") {
    console.log("Cool choice!");
}else {
    console.log("Interesting color!");
}
// Question: 18 Ask for the day of the week. If it’s "Sunday", alert "Weekend!"; else alert "Weekday".
var days = prompt("Enter the day of the week")
if (days === "sunday"){
    alert("Weekend!")
}else {
    alert("Weekday")
}
// Question: 19 Ask the user to enter a fruit. If it's "banana" or "apple", alert "We have that!"; else alert "Sorry, out of stock."
var fruits = prompt("Enter your favourite fruit name");
if (fruits === "banana" || fruits === "apple"){
    console.log("We have that!");
} else {
    console.log("Sorry, out of stock.");
}

// Question: 20 Ask the user to type "start" to begin. If they do, alert "Game started!"; else alert "Waiting for input..."
var gameplay = prompt("Type start to begin.");
if (gameplay === "start"){
    alert("Game started!")
}else {
    alert("Wairing for input")
}



