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
    hash[char] = (hash[char] || 0) + 1;
  }
  return hash;
}

const rearrangeProgram = (splitInput) => {
  const mapOfProgramLetters = {};
};

const solvePartTwo = (splitInput, coloursMap, letterFrequency) => {
  const rearrangedInput = rearrangeProgram(splitInput);
  return solvePartOne(rearrangedInput, coloursMap);
};

const solveDayOne = (input) => {
  const splitInput = input[0].split("");
  const coloursMap = buildColoursMap();
  const partOne = solvePartOne(splitInput, coloursMap);
  const letterFrequency = getFrequency(splitInput);
  const partTwo = solvePartTwo(splitInput, coloursMap, letterFrequency);
  return partOne;
};

// console.log(buildColoursMap());
console.log(solveDayOne(input));
