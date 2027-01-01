const fs = require("fs");
const input = fs.readFileSync("./day2input.txt", "utf-8").split("\n");

const solvePartOne = (splitInput, colours) => {
  let total = 0;
  let currentLetter = "r";
  for (let i = 0; i < splitInput.length; i++) {
    total += colours[currentLetter][splitInput[i]];
    currentLetter = splitInput[i];
  }
  return total;
};

const buildColoursMap = () => {
  const coloursLetter = "roygbv";
  let coloursLetterSplit = coloursLetter.split("");
  const coloursLetterLength = coloursLetterSplit.length;
  const coloursMap = {};

  for (let i = 0; i < coloursLetterLength; i++) {
    const firstLetter = coloursLetterSplit[0];
    coloursMap[firstLetter] = {};
    coloursLetterSplit.push(firstLetter);
    coloursLetterSplit.shift();
    for (let j = 0; j < coloursLetterLength; j++) {
      coloursMap[firstLetter][coloursLetterSplit[j]] = j + 1;
    }
  }

  return coloursMap;
};

function getFrequency(splitInput) {
  let hash = {};
  for (const char of splitInput) {
    hash[char] = (hash[char] || "") + char;
  }
  return hash;
}

const rearrangeProgram = (splitInput, coloursMap) => {
  const letterFrequency = getFrequency(splitInput);
  let keysSortedByValue = {};
  let currentLetter = "r";
  let newOrderOfLetters = [];

  for (const [key] of Object.entries(coloursMap)) {
    keysSorted = Object.keys(coloursMap[key]).sort((a, b) => coloursMap[key][b] - coloursMap[key][a]);
    keysSortedByValue[key] = keysSorted;
  }

  for (let [letter, count] of keysSortedByValue[currentLetter]) {
    if (letterFrequency[letter]) {
      const splitLetter = letterFrequency[letter].split("");
      console.log(splitLetter);
      newOrderOfLetters.push(...splitLetter);
      currentLetter = letter;
      delete letterFrequency[letter];
    }
  }

  console.log(newOrderOfLetters);
  return newOrderOfLetters;
};

const solvePartTwo = (splitInput, coloursMap) => {
  const rearrangedInput = rearrangeProgram(splitInput, coloursMap);
  return solvePartOne(rearrangedInput, coloursMap);
};

const solveDayOne = (input) => {
  const splitInput = input[0].split("");
  const coloursMap = buildColoursMap();
  const partOne = solvePartOne(splitInput, coloursMap);
  const partTwo = solvePartTwo(splitInput, coloursMap);
  return { partOne, partTwo };
};

// console.log(buildColoursMap());
console.log(solveDayOne(input));
