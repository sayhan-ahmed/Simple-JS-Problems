function maxNumber(numbers) {
  let biggest = numbers[0];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > biggest) {
      biggest = numbers[i];
    }
  }
  return biggest;
}

console.log(maxNumber([1, 3, 6, 9, 5, 3]));
