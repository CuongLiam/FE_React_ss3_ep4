let a : string  = "2";
let b : number = 2;

let c : boolean = a == b; // true 
// When you use the loose equality operator (==), TypeScript performs a type coercion before
//  comparing the values. In this case, it converts the string "2" to a number using the ToNumber algorithm.

// According to the ECMAScript specification, when you convert a string to a number using ToNumber,
// it tries to parse the string as a numeric value. If the string starts with a numeric value,
// it extracts that value and ignores the rest.

// So, in this case, "2" is converted to the number 2, and then compared to the number 2 using the == operator.
//  Since the values are equal, the comparison returns true.
let d : boolean = a === b; // false
// On the other hand, when you use the strict equality operator (===),
//  TypeScript checks for both value and type equality. Since a is a string and b is a number,
//   they are not the same type, and the comparison returns false, even though the values are equal.

// ko cung kieu du lieu nen ko recommend
console.log(`${c} ${d}`);
