// Part 1: Growing Pains

const PI = 3.1415;
const radius = 5;
const spacePerPlant = 0.8;
const startingPlants = 20;

const maxPlants = (PI * radius ** 2) / spacePerPlant;

// Week 1
let plants = startingPlants * 2 ** 1;
let percent = (plants / maxPlants) * 100;

if (percent > 80) {
  console.log("Week 1: Prune");
} else if (percent >= 50) {
  console.log("Week 1: Monitor");
} else {
  console.log("Week 1: Plant");
}

// Part 2: Thinking Bigger

plants = startingPlants * 2 ** 2;
percent = (plants / maxPlants) * 100;

if (percent > 80) {
  console.log("Week 2: Prune");
} else if (percent >= 50) {
  console.log("Week 2: Monitor");
} else {
  console.log("Week 2: Plant");
}

// Part 3: Errors in Judgement

plants = startingPlants * 2 ** 3;
percent = (plants / maxPlants) * 100;

if (percent > 80) {
  console.log("Week 3: Prune");
} else if (percent >= 50) {
  console.log("Week 3: Monitor");
} else {
  console.log("Week 3: Plant");
}
