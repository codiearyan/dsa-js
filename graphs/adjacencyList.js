const myMap = new Map();

// myMap.set("name", "Aryan")
// myMap.set("name2", "Aryan2")
// console.log(myMap)

// myMap.delete("name")
// console.log(myMap)

myMap.forEach((k) => console.log(k));

for (let [key, value] of myMap) {
  console.log("key", key);
  console.log("value", value);
}

class Graph {
  constructor() {
    this.adjacency = new Map();
  }

  //this adds a new vertex (a node which is connected to other nodes)
  //we can call it a node
  addNode(node) {
    if (!this.adjacency.has(node)) {
      this.adjacency.set(node, []);
    }
  }

  //as edge is a line between two nodes, it needs 2 nodes
  addEdge(node1, node2) {
    //1. first we just make sure that two nodes exist before creating edge b/w them
    if (!this.adjacency.has(node1)) {
      this.addNode(node1);
    }

    if (!this.adjacency.has(node2)) {
      this.addNode(node2);
    }

    const node1Edges = this.adjacency.get(node1); // here we get array

    //undirected graph, so will have edges for both directions from node1->node2, node2->node1
    node1Edges.push(node2);

    this.adjacency.get(node2).push(node1);
  }

  removeNode(node) {
    if (this.adjacency.has(node)) {
      const connectedNodes = this.adjacency.get(node);
      console.log(connectedNodes);

      for (let v of connectedNodes) {
        this.removeEdge(v, node);
      }

      this.adjacency.delete(node);
    }
  }

  removeEdge(node1, node2) {
    if (this.adjacency.has(node1) && this.adjacency.has(node2)) {
      const connectedNodesOfNode1 = this.adjacency.get(node1);
      const connectedNodesOfNode2 = this.adjacency.get(node2);
      if (!connectedNodesOfNode1.includes(node2)) {
        console.log(`node ${node1} and ${node2} are not connected`);
        return;
      }
      //undirected nodes, so removing edge means removing it from both
      const newConnectedNodes1 = connectedNodesOfNode1.filter(
        (a) => a != node2,
      );
      const newConnectedNodes2 = connectedNodesOfNode2.filter(
        (a) => a != node1,
      );

      this.adjacency.set(node1, newConnectedNodes1);
      this.adjacency.set(node2, newConnectedNodes2);
    }
  }

  printGraph() {
    for (let [key, value] of this.adjacency) {
      console.log(`${key} => ${value}`);
    }
  }
}

let myGraph = new Graph();
// myGraph.addNode(1)
myGraph.addEdge(2, 3);
myGraph.addEdge(1, 2);
myGraph.addEdge(1, 4);
myGraph.printGraph();

console.log("------------");
myGraph.removeEdge(2, 1);
myGraph.printGraph();

console.log("--------");
myGraph.removeNode(1);
myGraph.printGraph();
// myGraph.removeNode(1)
// console.log(myGraph.adjacency)

// number of nodes = 5
// edges - [[0,1],[2,3],[0,4]]

function buildAdjacencyList(edges) {
  let adjList = {};

  for (let edge of edges) {
    let v1 = edge[0];
    let v2 = edge[1];

    console.log(adjList);
    if (v1 in adjList) {
      // console.log(adjList);
      adjList[v1].push(v2);
      // adjList.set(v1, v2);
    } else {
      adjList[v1] = [v2];
    }
  }
  console.log(adjList);
}

buildAdjacencyList([
  [0, 1],
  [2, 3],
  [0, 4],
]);
