class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {
        const graph = new Map();
        const dfs = (node, state, parent) => {
            if (state[node] === 1) return true;
            if (state[node] === 2) return false;

            state[node] = 1;
            for (const neigh of graph.get(node) ?? []) {
                if (neigh == parent) continue;
                dfs(neigh, state, node);
            }
            state[node] = 2;
            return false;
        };

        for (const [u, v] of edges) {
            if (!graph.has(u)) graph.set(u, []);
            if (!graph.has(v)) graph.set(v, []);
            graph.get(u).push(v);
            graph.get(v).push(u);
        }

        console.log(graph);

        const state = Array(n).fill(0);
        let count = 0;
        for (let i = 0; i < n; i++) {
            if (state[i] == 0) count++;
            dfs(i, state, -1);
        }
        return count;
    }
}
