//we use 2d array
const matrix = [
  [0, 1, 1, 0],
  [1, 0, 1, 1],
  [1, 1, 0, 1],
  [0, 1, 1, 0],
];

//intersection between two nodes is - 1

//for the size of matrix it is number of nodes (n)

class Graph {
  constructor(size) {
    this.size = size;
    this.adjacencyMatrix = Array.from({ length: size }, () =>
      Array(size).fill(0),
    );
    console.log(this.adjacencyMatrix);
  }

  addEdge(node1, node2) {
    if (node1 > this.size - 1 || node2 > this.size - 1) {
      console.log("incorrect nodes passed");
      return;
    }
    this.adjacencyMatrix[node1][node2] = 1;
    this.adjacencyMatrix[node2][node1] = 1;
  }

  printGraph() {
    for (let i = 0; i < this.adjacencyMatrix.length; i++) {
      console.log(this.adjacencyMatrix[i]);
    }
  }

  removeEdge(node1, node2) {
    this.adjacencyMatrix[node1][node2] = 0;
    this.adjacencyMatrix[node2][node1] = 0;
  }
}

const g = new Graph(5);
g.printGraph();
console.log("---------");
g.addEdge(2, 3);
g.printGraph();
console.log("-------");
g.addEdge(1, 2);
g.printGraph();
console.log("----------");
g.removeEdge(1, 2);
g.printGraph();

// number of nodes = 5
// edges - [[0,1],[2,3],[0,4]]
function buildAdjacencyMatrix(edges, numberOfNodes) {
  const adjMatrix = Array.from({ length: numberOfNodes }, () =>
    Array(numberOfNodes).fill(0),
  );

  for (let edge of edges) {
    const v1 = edge[0];
    const v2 = edge[1];
    adjMatrix[v1][v2] = 1;
  }

  console.log(adjMatrix);
}

buildAdjacencyMatrix(
  [
    [0, 1],
    [2, 3],
    [0, 4],
  ],
  5,
);
