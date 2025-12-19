console.log("🚀 JS Playground is running! Let's get started.");

/* 
 * EXERCISE 1: ARRAYS
 * Goal: Create a list of tech skills and manipulate it.
 */

console.log("\n--- EXERCISE 1: ARRAYS ---");

// TODO: 1. Create an array called 'skills' with "HTML", "CSS", "JS"
let skills = ["HTML", "CSS", "JS"];

// TODO: 2. Add "React" to the end of the array (hint: push)
skills.push("React");

// TODO: 3. Log the array to the console
console.log(skills);


/* 
 * EXERCISE 2: LOOPS
 * Goal: Iterate through your skills.
 */


// TODO: Write a for loop (or for..of loop) to log each skill like: "I am learning [Skill]"
for (let skill of skills) {
    console.log("I am learning " + skill);
}

/* 
 * EXERCISE 3: OBJECTS
 * Goal: Model a student profile.
 */

// TODO: Create an object called 'student' with keys: name, age, isReady
// let student = ...
console.log("\n--- EXERCISE 3: OBJECTS ---");
let student = {
    name: "John",
    age: 25,
    isReady: true
};
let studentName = student.name;
let studentAge = student.age;
let studentIsReady = student.isReady;
// TODO: Log a message using the object properties: "Student [name] is [age] years old."
console.log("Student " + student.name + " is " + student.age + " years old.");

/* 
 * EXERCISE 4: FUNCTIONS
 * Goal: Write reusable code blocks.
 */

console.log("\n--- EXERCISE 4: FUNCTIONS ---");

// TODO: 1. Write a function named 'greet' that takes a name parameter and logs "Hello, [name]!"
// function greet(name) { ... }
function greet(name) {
    console.log("Hello, " + name + "!")
}

// TODO: 2. Call the 'greet' function with your name
// greet("Your Name");
greet("Eduardo")

// TODO: 3. Write a function named 'square' that takes a number and returns its square
// function square(num) { ... }
function square(num) {return num * num}

square(5)
// TODO: 4. Log the result of square(5)
// console.log(...);
console.log("this is your number " + square)

console.log("\n✅ Check the console to see your results!");

export {};
