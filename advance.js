// Title: Advanced JavaScript Conditional Logic Practice
// Instructions:
// Write JavaScript if - else if - else conditions to solve the following problems. Use logical operators like && and || where applicable. Do not write solutions here—just practice writing the condition blocks.


// Question:1 Age-Based Grade Check
// Check a student's marks and display:
// "Distinction" if marks ≥ 80
// "Pass" if marks ≥ 50 and < 80
// "Fail" if marks < 50
// "Invalid Marks" if marks are not between 0 and 100

var marks = prompt("Enter your Marks.");
marks = Number(marks);
if (marks >= 80){
    console.log("Distinction");
}else if(marks >= 50 && marks < 80){
    console.log("Pass");
}else if(marks < 50){
    console.log("Fail");
}else {
    console.log("Invalis marks");
}



// Question: 2 Discount Eligibility Based on Age and Membership
// Given a person's age and membership status, show:
// "Senior Premium Discount" if age ≥ 60 and is a premium member
// "Senior Discount" if age ≥ 60
// "Premium Discount" if a premium member
// "No Discount" otherwise

var age2 = prompt("Enter your age");
var membership = prompt("Are you a member? (yes/no)");

age2 = Number(age2);
if (age2 >= 60 && membership=== "yes") {
    alert("Senior premium Discount")
}else if(age2 >= 60){
    alert("Senior Discount")
}else if(membership=== "yes"){
    alert("Premium Discount")
}else{
    alert("No Discount")
}


// Question: 3 Login and Email Verification
// If user is logged in and email is verified → "Access granted"
// If user is logged in but not verified → "Please verify your email"
// If not logged in → "Please log in"

var login  = prompt("Are you login? (yes/no)");
var verification = prompt("Are you verified? (yes/no)");

if (login === "yes" && verification=== "yes"){
    console.log("Access granted.");
}else if(login === "yes" && verification === "no"){
    console.log("Please verify your email.");
}else if (login === "no"){
    console.log("Please Login.");
}


// Question: 4 Contest Eligibility
// Check if a person is eligible to enter a contest:
// Must be between ages 18–35
// Must be from Pakistan or India
// Must not be banned
// Display appropriate messages for age, region, or ban issues.

var age3 = prompt("Enter your age");
var country = prompt("Enter your country name? (Pakistan/India)");
var banned = prompt("Are you banned? (yes/no)");

if(age3 < 18 || age3 > 35){
    console.log("You are nott eligible due to age validations");
}
else if (country !== "pakistan" && country !== "india")
    {
    console.log("You are nott eligible due to country validations");
}else if (banned === "yes"){
    console.log("You are banned for this contest!");
}else {
    console.log("You are eligible for this contest. ");
    
}



// Question:5 Subscription Access Check
// Given the subscription plan and login status:
// "Welcome Premium User" if plan is "premium" and logged in
// "Welcome Free User" if plan is "free" and logged in
// "Please log in to continue" if not logged in
// "Invalid subscription" otherwise

var login2 = prompt("Are you loggin? (yes/no)");
var subscription = prompt("Enter your subscription plan? (premium/free)");

if (subscription === "premium" && login2 === "yes"){
    console.log("Welcome premium user.");
}else if(subscription === "free" && login2 === "yes"){
    console.log("Welcome free user.");
}else if(login2 === "no"){
    console.log("Please Login to continue.");
}else {
    console.log("Invalid subscription.");
}





// Question:6 Product Purchase Validation
// Check product conditions:
// "Buy now with discount" if price > 1000, in stock, and user is a member
// "Buy now" if in stock
// "Out of stock" if stock === 0
// "Invalid product" otherwise


var price = prompt("Enter the price :");
var stock = prompt("Enter stock quantity (0/1)");
var member = prompt("Are you a member? (yes/no)");

price = Number(price);
stock = Number(stock);

if (price > 1000 && stock === 1 && member === "yes"){
    console.log("Buy now with discount.");
}else if(stock === 1){
    console.log("Buy Now!");
}else if(stock === 0){
    console.log("Out of stock");
}else {
    console.log("Invalid Product");
}



// Question:7Work Hours Check
// Check based on hoursWorked and
// "Overtime" if hours > 40 and not a weekend
// "Weekend work" if hours > 0 and is weekend
// "Regular hours" if ≤ 40
// "No work" if hours === 0

var workhour = prompt("Enter your working hour:");
var weekend = prompt ("Is it weekend? (yes/no)");
workhour = Number(workhour);

if (workhour > 40 && weekend === "not"){
    console.log("Overtime");
} else if(workhour > 0 && weekend === "yes"){
    console.log("Weekend work");
}else if(workhour <= 40){
    console.log("Regular hour");
}else{
    console.log("No Work");
}


// Question : 7 Age and Gender Classification
// Given a user's age and gender:
// "Teen Male" if age 13–19 and gender is "male"
// "Teen Female" if age 13–19 and gender is "female"
// "Adult" if age ≥ 20
// "Child" if age < 13

var age4 = prompt("Enter your age");
var gender = prompt("enter your gender (male/female)");

age4 = Number(age4);

if (age4 >= 13 && age4 <= 19 && gender=== "male"){
    console.log("Teen Male");
}else if(age4 >= 13 && age4 <= 19 && gender==="female"){
    console.log("Teen Female");
}else  if(age4 >= 20){
    console.log("Adult");1
}else {
    console.log("Child");
}




// Question: 8 Weather Warning System
// Based on temperature and humidity:
// "Heatwave Alert" if temp ≥ 40 and humidity ≥ 60
// "Hot and Dry" if temp ≥ 40 and humidity < 60
// "Cool Weather" if temp ≤ 20
// "Moderate" otherwise

var temperature1 = prompt("Enter the temperature");
var humidity = prompt("Enter the humudity");

temperature1 = Number (temperature1);
humidity = Number(humidity);

if(temperature1 >= 40 && humidity >= 60){
    console.log("Heat wave alert");
}else if(temperature1 >= 40 && humidity < 60){
    console.log("Hot and Dry");
}else if (temperature1 <= 20){
    console.log("Cool Weather");
}else {
    console.log("Moderate");
}





// Question:10 Score Grading System
// Given a score between 0–100:
// "Excellent" for 90–100
// "Good" for 70–89
// "Average" for 50–69
// "Poor" for 30–49
// "Fail" below 30
// "Invalid Score" if out of range

var score1 = prompt("Enter your score between 0-100 :");
score1 = Number(score1);

if (score1 >= 90 && score1 <= 100){
    console.log("Excellent");
}else if(score1 >=70 && score1 <= 89){
    console.log("Good");
}else if(score1 >= 50 && score1 <= 69){
    console.log("Average");   
}else if(score1 >= 30 && score1 <= 49){
    console.log("Poor");
}else if(score1 >= 0 && score1 < 30){
    console.log("Fail");   
}else {
    console.log("Out of range");
}




// Question: 11 Course Access Control
// To access a course:
// Must be logged in
// Must be enrolled
// Must not be banned
// Show: "Access granted", "Enroll in course first", "User is banned", or "Please log in"

var loggedin = prompt("Are you logged in? (yes/no)");
var enrolled = prompt("Are you enrolled? (yes/no)");
var banned1 = prompt("Are you banned? (yes/no)");

if (loggedin === "no"){
    console.log("Please Login.");
}else if(enrolled === "no"){
    console.log("Enroll in cource first.");
}else if(banned1 === "yes"){
    console.log("User is banned.");
}else {
    console.log("Access granted.");
}



// Quetion:12 Driving Conditions
// Given a user's speed and license status:
// "License suspended" if speed > 120
// "Warning" if speed between 100–120
// "Normal driving" if speed ≤ 100 and has license
// "Driving without license" otherwise

var speed = prompt("Enter your speed");
speed = Number(speed);

var license = prompt("Do you have a licence? (yes/no)");

if (speed > 120){
    console.log("Licence suspended");
}else if(speed >= 100 && speed <=120){
    console.log("Warning");
}else if(speed <= 100 && license === "yes"){
    console.log("Normal driving");
}else {
    console.log("Driving without licence");
}





// Question:13 Order Processing Status
// For an online order:
// "Order on the way" if payment is complete and shipped
// "Preparing your order" if payment is complete and not shipped
// "Awaiting payment" if payment is pending
// "Payment failed" if transaction failed

var payment = prompt("Enter your payment : (complete/pending)");
var shipped = prompt("Is the order shipped? (yes/no)");

if(payment === "complete" && shipped === "yes"){
    console.log("Order on the way");
} else if(payment === "complete" && shipped === "no"){
    console.log("Preparing your order");
}else if (payment === "pending"){
    console.log("Awaiting payment");
}else {
    console.log("Payment failed");
}




// Quetion: 14 Battery Status Checker
// Given battery level and charging state:
// "Fully Charged" if level === 100
// "Charging..." if level < 100 and charging
// "Low Battery" if level < 20 and not charging
// "Battery OK" otherwise

var batterylevel = prompt("Enter your battey level");
var charged = prompt("Is your battery charged? (yes/no)");

batterylevel = Number(batterylevel);
if(batterylevel === 100){
    console.log("Fully charged");
}else if(batterylevel < 100 && charged === "yes"){
    console.log("Charging");
}else if(batterylevel < 20 && charged === "no"){
    console.log("Low Battery");
}else {
    console.log("Battery Ok");
}




// Question : 15 Browser and Device Compatibility Check
// Based on user's browser and device:
// "Full features enabled" if browser is Chrome and device is Desktop
// "Limited mobile features" if browser is Chrome and device is Mobile
// "Please switch to Chrome" for all other browsers

var browser = prompt("Enter the name of your browser (Chrome, Safari,frirefox:");
var device = prompt("Enter your device (Desktop or Mobile):");

if (browser === "chrome" && device === "desktop"){
    console.log("Full features enabled");
}else if(browser === "chrome" && device === "mobile"){
    console.log("Limited mobile features");
}else {
    console.log("Please switch to chrome");
}