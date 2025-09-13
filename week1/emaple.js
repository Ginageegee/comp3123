//Excersise 1 
function CapitalizeFirstLetter(str) {
    return str
        //split the string into words
        .split(" ")
        //capitalize the first letter of each word
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        //join the words back into a single string
        .join(" ");
}
let input = "the quick brown fox";
let output = CapitalizeFirstLetter(input);
console.log(output); // Output: "The Quick Brown Fox"

//Excersise 2
let numbers = [1000, 510, 440];
//find the maximum value in the array
let maxNumber = Math.max(...numbers);
console.log(maxNumber);


//Excersise 3
function moveLastThreeToFront(str) {
    if (str.length < 3) {
      return "String length must be at least 3 characters.";
    }
  
    // Take the last 3 characters
    let lastThree = str.slice(-3);
  
    // Take the rest of the string (excluding last 3)
    let rest = str.slice(0, -3);
  
    // Concatenate last 3 + rest
    return lastThree + rest;
  }
  

  console.log(moveLastThreeToFront("JavaScript"));  
  console.log(moveLastThreeToFront("Hello"));       
  console.log(moveLastThreeToFront("abc")); 
  console.log(moveLastThreeToFront("hi"));  

//Excersise 4
function angleType(angle) {
    if (angle > 0 && angle < 90) {
      return "Acute angle";
    } else if (angle === 90) {
      return "Right angle";
    } else if (angle > 90 && angle < 180) {
      return "Obtuse angle";
    } else if (angle === 180) {
      return "Straight angle";
    } else {
      return "Invalid angle (must be between 0 and 180)";
    }
  }
  
 
  console.log(angleType(45));  
  console.log(angleType(90));  
  console.log(angleType(120));  
  console.log(angleType(180));  
  console.log(angleType(200));  
  