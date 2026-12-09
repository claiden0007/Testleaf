let number = 1331;
let num = String(number);

if (number > 0) {
  let rev = '';
  for (let n of num) {
    rev = n + rev;
  }
  console.log(rev);

  if (number == rev) {
    console.log('The number is a pallidrome');
  } else {
    console.log('The number is not a pallidrome');
  }
} else if (number < 0) {
  console.log('This number is not a pallidrome');
}
