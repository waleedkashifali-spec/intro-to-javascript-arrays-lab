/*
Exercise 1: Define an empty array

1) Create an empty array and assign it to a variable called `foods`.

Exercise 1 has been completed for you:
*/

const foods = [];

console.log('Exercise 1 result:', foods);

/*
Exercise 2: Add strings to the array

1) Add 'pizza' and 'cheeseburger' to the `foods` array.

Note: 'pizza' should be the first item in the array, followed by 'cheeseburger'.

Complete Exercise 2 in the space below:
*/


foods.push('pizza', 'cheeseburger');

console.log('Exercise 2 result:', foods);

/*
Exercise 3: Insert at the beginning
1) Insert 'taco' at the beginning of the array
*/
foods.unshift('taco');

console.log('Exercise 3 result:', foods);

/*
Exercise 4: Access an array element
1) Retrieve 'pizza' and assign to favFood
*/
const favFood = foods[1];

console.log('Exercise 4 result:', favFood);

/*
Exercise 5: Insert an element between two others
Insert 'tofu' between 'pizza' and 'cheeseburger'
*/
foods.splice(3, 0, 'tofu');

console.log('Exercise 5 result:', foods);

/*
Exercise 6: Replace elements
Replace 'pizza' with 'sushi' and 'cupcake'
(‘pizza’ is at index 1)
*/
foods.splice(1, 1, 'sushi', 'cupcake');

console.log('Exercise 6 result:', foods);

/*
Exercise 7: Using slice()
Create new array with 'sushi' and 'cupcake'
They are now at index 1 and 2
*/
const yummy = foods.slice(1, 3);

console.log('Exercise 7 result:', yummy);

/*
Exercise 8: Finding an index
Find index of 'tofu'
*/
const soyIdx = foods.indexOf('tofu');

console.log('Exercise 8 result:', soyIdx);

/*
Exercise 9: Joining elements
Create string: 'taco -> sushi -> cupcake -> tofu -> cheeseburger'
*/
const allFoods = foods.join(' -> ');

console.log('Exercise 9 result:', allFoods);

/*
Exercise 10: Check for an element
Check if foods contains 'soup'
*/
const hasSoup = foods.includes('soup');

console.log('Exercise 10 result:', hasSoup);

/*
Exercise 11: Odd numbers from an array
Push each odd number to new array `odds`
*/
const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds = [];

for (const n of nums) {
  if (n % 2 !== 0) {
    odds.push(n);
  }
}

console.log('Exercise 11 result:', odds);

/*
Exercise 12: FizzBuzz with arrays
*/
const fizz = [];
const buzz = [];
const fizzbuzz = [];

for (const n of nums) {
  if (n % 3 === 0) fizz.push(n);
  if (n % 5 === 0) buzz.push(n);
  if (n % 3 === 0 && n % 5 === 0) fizzbuzz.push(n);
}

console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);

/*
Exercise 13: Retrieve the Last Array
*/
const numArrays = [
  [100, 5, 23],
  [15, 21, 72, 9],
  [45, 66],
  [7, 81, 90]
];

const numList = numArrays[numArrays.length - 1];

console.log('Exercise 13 result:', numList);

/*
Exercise 14: Accessing within nested arrays
Retrieve the number 66
*/
const num = numArrays[2][1];

console.log('Exercise 14 result:', num);

/*
Exercise 15: Nested array sum
*/
let total = 0;

for (const arr of numArrays) {
  for (const number of arr) {
    total += number;
  }
}

console.log('Exercise 15 result:\n', total);
