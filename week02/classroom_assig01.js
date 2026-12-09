let array = [10, 20, 30, 20, 40, 10, 50];

array.sort((a, b) => a - b);

for (let i = 0; i<array.length; i++){
  if(array[i] === array[i + 1]){
    console.log(array[i]);
  }
}



