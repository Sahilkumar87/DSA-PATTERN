const v = 5;
const edges = [[0, 1], [0, 2], [1, 3]];
const adj = Array.from({ length: v}, () => []);

for(const [u, v] of edges){
    adj[u].push(v);
    adj[v].push(u); // remove for directed graph
}

console.log(adj);

/*

for of -> value return kerta h , arr, string, set, map
for in -> index return kerta h, object
 */