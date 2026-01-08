function EvenNumbers(numbers) {
  let even = [];

  for (let i = 0; i < numbers.length; i++) {
    let num = numbers[i];

    if (num % 2 === 0) {
      even.push(num);
    }
  }

  return even;
}

console.log(EvenNumbers([1, 2, 3, 4, 5, 6]));
