function reverseString(str) {
  let reversedResult = "";

  for (let i = str.length - 1; i >= 0; i--) {
    let currentLetter = str[i];
    reversedResult = reversedResult + currentLetter;
  }
  return reversedResult;
}

console.log(reverseString("hello"));
