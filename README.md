# Knight’s Travails 🐎
A Knight’s Travails pathfinding algorithm implemented in JavaScript, developed as part of the JavaScript curriculum of The Odin Project.
This project focuses on graph traversal, algorithmic problem solving, and pathfinding logic, using a chessboard as the domain.

## 🚀 Overview
The Knight’s Travails project computes the shortest path a knight can take from a starting position to a target position on a standard 8×8 chessboard.
Key learning objectives:
- Implement graph traversal algorithms
- Modelizing the chessboard as a graph
- Use Breadth-First Search (BFS) to find the shortest path efficiently

## ✨ Features
- Input any start and end positions on an 8×8 chessboard
- Compute the shortest sequence of moves for the knight
- Display the sequence of moves clearly
- Handle invalid inputs gracefully
- Efficient computation using BFS

## 🧱 Built With
1. Tools
- JavaScript (ES6+) — core logic and algorithms
- Node.js — to run test scripts

2. Key Concepts
- Graph representation of a chessboard
- BFS for shortest path calculation
- Nodes, edges, and parent tracking
- Time and space complexity analysis

## 🛠️ Getting Started
Clone the repository:

```
git clone https://github.com/chacka1315/knights-travails.git
cd knights-travails
node main.js
```

**Example Usage**
```
import { knightMoves } from "./knightMoves.js";
knightMoves([3, 3], [4, 3]); // 3 moves : [3,3] --> [5,4] --> [3,5] --> [4,3]
knightMoves([0, 0], [7, 7]); // 6 moves : [0,0] --> [2,1] --> [4,2] --> [6,3] --> [4,4] --> [6,5] --> [7,7]
knightMoves([0, -1], [7, 7]); //Invalid position :(
```

📁 Project Structure
```
knights-travails/
├── README.md                # Project documentation
├── main.js                  # Entry / demo runner
├── knightMoves.js           # Core algorithm: compute knight moves / path finder
├── movePossibilities.js     # Generate possible moves from a position
├── isValid.js               # Board/position validation helpers
├── parents.js               # Parent-tracking utilities for path reconstruction
├── visited.js               # Visited-set management for BFS
└── .git/                    # Git metadata
```

