class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n, edges) {
        if (edges.length != n - 1) return false;
        const graph = new Map();
        const dfs = (node, state, parent) => {
            if (state[node] === 1) return true;
            if (state[node] === 2) return false;

            state[node] = 1;
            for (const neigh of graph.get(node) ?? []) {
                if (neigh == parent) continue;
                const cycleFound = dfs(neigh, state, node);
                if (cycleFound) return true;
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
        const cycleFound = dfs(0, state, -1);
        console.log({ state, cycleFound });
        if (cycleFound) return false;
        return state.every(s => s === 2);;
    }
}
