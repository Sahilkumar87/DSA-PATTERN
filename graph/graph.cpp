#include<iostream>
#include <vector>
using namespace std;

class graph{
    public:
    vector<vector<int>> adj;

    
    void test(int n, vector<vector<int>> &edges){
        adj.resize(n);
        for(int i = 0; i<edges.size(); i++){
        vector<int> edge = edges[i];
        int src = edge[0];
        int dest = edge[1];
        adj[src].push_back(dest);
        adj[dest].push_back(src);
        
    }
    }

};

int main(){
    graph g;
    int n;
    vector<vector<int>> edges = {{0, 1}, {1, 2}};
    cout << "enter the num" << endl;
    cin >> n;
    g.test(n, edges);
    vector<int> temp = g.adj[1];
    for(int i : g.adj[1]){
        cout << i << endl;

    }
    cout << endl;

return 0;
}