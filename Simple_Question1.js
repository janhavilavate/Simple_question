//Conditional statement
//1.answer
let num=prompt("Enter a number");
if(num>0){
    console.log("positive");
}
else{
    if(num<0){
     console.log(nagative);
    }
    else{
        console.log(zero);
    }
}
//2.answer
let num1= prompt("Enter a number")
if(num%2==0){
    console.log("Even")
}
else{
    console.log("Odd")
}
//3.answer
let age= prompt("Enter your age")
if(age>=18){
    console.log("Eligible")
}
else{
    console.log("Not eligible")
}
//4.answer
let a = 10;
let b = 25;
if (a > b) {
  console.log(a + " is greater than " + b);
} else if (b > a) {
  console.log(b + " is greater than " + a);
}else {
  console.log("Both numbers are equal.");
}
//5.answer
let c = 10;
let d = 25;
let e = 15;
let greatest;
if (c >= d && c >= e) {
    greatest = a;
} else 
  if (d >= c && d >= e) {
  greatest = d;
} else {
  greatest = e;
}
console.log("The greatest number is:", greatest);
//6.answer
let year = 2024; 
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log(year + " is a leap year.");
} else {
  console.log(year + " is not a leap year.");
}
//8.answer
let marks = prompt("Enter marks (0–100):");
if (marks >= 90) {
    console.log("Grade: A");
} 
else if (marks >= 75) {
    console.log("Grade: B");
} 
else if (marks >= 60) {
    console.log("Grade: C");
} 
else if (marks >= 40) {
    console.log("Grade: D");
} 
else {
    console.log("Grade: F");
}
//9.answer
let number = 65

if (number % 5 === 0 && number % 11 === 0) {
  console.log("Divisible by both 5 and 11");
} else {
  console.log("Not divisible by both 5 and 11");
}
//10.answer
let x = 9; 
let result1 = x % 2 === 0 ? "Even" : "Odd";
console.log(result1);
//Looping statement
//1.answer
for(let y=1; y<=10; y++){
    console.log(y);
}
//2.answer
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("The sum numbers from 1 to 100 is:"+sum);
//3.answer
for (let i = 1; i <= 50; i++){
  if (i % 2 === 0) {
    console.log(i);
  }
}
//5.answer
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
//Array
//1.answer
let array1=[1,2,3,4,5]
for (let i=0; i<=array1.length; i++)
console.log(array1[i]);
//2.answer
let array2 = [100,300,500,700,800];
let length = array2.length;
console.log("Length of array is:", length);
//3.answer
let name = ["janvi", "diksha", "shruti", "vaishnavi"];
let first = name[0];
let last = name[name.length - 1];
console.log("First element is:", first);
console.log("Last element is:", last);
//4.answer
name.push("vrushti");
console.log(name);
//5.answer
name.pop();
console.log(name);
//8.answer
let array3 = [1,2,3,4,5,6,7,8,9,10];
let evenNumber = 0;
for (let i = 0; i<array3.length; i++) {
    if(array3[i] % 2 === 0){
        evenNumber++;
    }
}
console.log("Even numbers count:", evenNumber);
//9.answer
array3.reverse();
console.log(array3);
//10.answer
let numbers = [100,200,500,600,300];
let largest = Math.max(...numbers);
console.log(largest); 
//Function
//1.answer
function abc(){
  console.log("Hello world");
}
abc();
//2.answer
function add(a, b) {
  return a + b;
}
let result = add(5, 7);
console.log(result); 
//3.answer
function EvenOrOdd(num1) {
if (num1 % 2 === 0) {
  console.log(num1+ "is even");
  } 
else {
  console.log(num1+ "is Odd");
  }
}
EvenOrOdd(6); 
EvenOrOdd(9);
//4.answer
function square(number1) {
  return number1 * number1;
}
result1 = square(10);
console.log(result1); 
//6.answer
function Largestnum(a, b, c) {
  return Math.max(a, b, c);
}
result2 = Largestnum(100,300,200);
console.log(result2); 




