import { isValid } from "./isValid.js";
import { moves } from "./movePossibilities.js";
import { Visited } from "./visited.js";
import { Parents } from "./parents.js";

export function knightMoves(start, end) {
  if (!isValid(start) || !isValid(end))
    return console.log("Invalid position :(");

  const visited = new Visited();
  const parents = new Parents();

  let queue = [start];
  visited.set(queue[0]);

  while (queue[0][0] !== end[0] || queue[0][1] !== end[1]) {
    moves.forEach((move) => {
      const i = queue[0][0] + move[0];
      const j = queue[0][1] + move[1];
      if (isValid([i, j]) && !visited.has([i, j])) {
        queue.push([i, j]);
        visited.set([i, j]);
        parents.set([i, j], queue[0]);
      }
    });

    queue.shift();
  }

  let path = [end];
  let strPath = `[${end}]`;
  let parent = parents.getParents(end);
  while (parent) {
    strPath = `[${parent}] --> ` + strPath;
    path.unshift(parent);
    parent = parents.getParents(path[0]);
  }
  console.log(`=> You made it in ${path.length - 1} moves!  Here's your path:`);
  console.log(strPath);
}
