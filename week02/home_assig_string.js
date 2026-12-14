//example1
let string = "Hello World";

let splitedString = string.split(" ");

let lastWord = splitedString[splitedString.length-1];

let lastWordLength = lastWord.length;

console.log(lastWordLength);

//example2

let  s = " fly me to the moon ";

let trimmedS = s.trim(" ");

let splitedS = trimmedS.split(" ");

let lastWordS = splitedS[splitedS.length-1];

let lengthOfS = lastWordS.length;

console.log(lengthOfS);


//example3
function isAnagram(str1, str2){
  str1 = str1.toLowerCase().trim(" ").split("");
  str2 = str2.toLowerCase().trim(" ").split("");

  let sortedStr1 = str1.sort().join("");
  let sortedStr2 = str2.sort().join("");

  return sortedStr1 === sortedStr2;
}
console.log(isAnagram('listen', 'silent'));











