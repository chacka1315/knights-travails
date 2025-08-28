import { knightMoves } from "./knightMoves.js";
knightMoves([3, 3], [4, 3]); // 3 moves : [3,3] --> [5,4] --> [3,5] --> [4,3]
knightMoves([0, 0], [3, 3]); // 2 moves : [0,0] --> [2,1] --> [3,3]
knightMoves([0, 0], [7, 7]); // 6 moves : [0,0] --> [2,1] --> [4,2] --> [6,3] --> [4,4] --> [6,5] --> [7,7]
knightMoves([0, -1], [7, 7]); //Invalid position :(
knightMoves([0, -1], [7, 8]); //Invalid position :(
