const number = [2,4,5,2,1,2];
let count = 0;

let k = 2;

for (let i = 0; i < number.length; i++){
  if (number[i] === k){
    count += 1;
  }
}
console.log(count);

