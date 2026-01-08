function vowelCount(word) {
  let vowel = 0;
  for (let i = 0; i < word.length; i++) {
    const letter = word[i].toLowerCase();

    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      vowel = vowel + 1;
    }
  }
  return vowel;
}

console.log(vowelCount("Programming"));
