function capitalizeWords(str) {
  let wordsArray = str.split(" ");
  let finalArray = [];

  for (let i = 0; i < wordsArray.length; i++) {
    let word = wordsArray[i];

    let firstLetter = word[0].toUpperCase();

    let restOfWord = word.slice(1);

    let fullWord = firstLetter + restOfWord;

    finalArray.push(fullWord);
  }

  return finalArray.join(" ");
}

console.log(capitalizeWords("hello world"));
