function countVowels(str) {
  let vowelcount = 0;
  for (let i in str) {
    if (
      str[i] == "a" ||
      str[i] == "e" ||
      str[i] == "i" ||
      str[i] == "o" ||
      str[i] == "u"
    ) {
      vowelcount += 1;
    }
  }
  return vowelcount;
}

console.log(countVowels("programming"));

