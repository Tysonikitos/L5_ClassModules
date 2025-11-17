import MineralWater from "./mineralWater.js";

const arr = [
  new MineralWater("Иван", 25, false, true),
  new MineralWater("Мария", 30, true, false)
];

arr.forEach(user => user.show());
