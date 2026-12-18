const fs = require("fs");
const input = fs.readFileSync("./day2input.txt", "utf-8").split("\n");

const colours = {
  r: {
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
    r: 6,
  },
  o: {
    o: 6,
    y: 1,
    g: 2,
    b: 3,
    v: 4,
    r: 5,
  },
  y: {
    o: 5,
    y: 6,
    g: 1,
    b: 2,
    v: 3,
    r: 4,
  },
  g: {
    o: 4,
    y: 5,
    g: 6,
    b: 1,
    v: 2,
    r: 3,
  },
  b: {
    o: 3,
    y: 4,
    g: 5,
    b: 6,
    v: 1,
    r: 2,
  },
  v: {
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
    r: 1,
  },
};

const solvePartOne = (splitInput) => {
  let total = 0;
  let currentLetter = "r";
  for (let i = 0; i < splitInput.length; i++) {
    total += colours[currentLetter][splitInput[i]];
    currentLetter = splitInput[i];
  }
  return total;
};

const solveDayOne = (input) => {
  const splitInput = input[0].split("");
  const partOne = solvePartOne(splitInput);
  return partOne;
};

console.log(solveDayOne(input));
