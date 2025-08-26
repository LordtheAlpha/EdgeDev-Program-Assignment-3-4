// Q1 Print the type of each variable
let name = "Alpha Prime";
let age = 27;
let student = true;

console.log(typeof name);     // string
console.log(typeof age);      // number
console.log(typeof student);  // boolean


// Q2 Print all even numbers from 1 to 50
for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}

// Q3  Print multiplication table of 5 using while loop
let i = 1;
while (i <= 12) {
    let product = i * 5;
    console.log(i + " x 5 = " + product);
    i++;
}

//  Q4 Check if a number is positive or negative
let num = 5;
if (num > 0) {
    console.log(num + " is positive");
} else {
    console.log(num + " is negative");
}

//  Q5 Rank marks
let mark = 91;
if (mark >= 90) {
    console.log("Grade A");
} else if (mark >= 75) {
    console.log("Grade B");
} else if (mark >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

//  Q6 Function to add two numbers
function add(a, b) {
    return a + b;
}

let sum = add(10, 30);
console.log(sum);

// Q7 Function to find the maximum of three numbers
function findMax(a, b, c) {
    let max = 0;

    if (a >= b && a >= c) {
        max = a;
    } else if (b >= a && b >= c) {
        max = b;
    } else {
        max = c;
    }

    return max;
}

let max = findMax(775, 775, 422);
console.log(max);

// Q8 FizzBuzz from 1 to 100
for (let i = 0; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// Q9 Function to check if a number is prime
function prime(n) {
    if (n <= 1) return "Not a Prime";

    for (let i = 2; i < n; i++) {
        if (n % i === 0) return "Not a Prime";
    }
    return "Prime";
}

let number = prime(7);
console.log(number);

// Q10 Array sum using a loop
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let element = 0;

for (let i = 0; i < array.length; i++) {
    element += array[i];
}

console.log("Sum:", element);
