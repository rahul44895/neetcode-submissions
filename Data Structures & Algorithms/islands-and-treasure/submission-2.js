class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        const m = grid.length,
            n = grid[0].length;
        const chestPost = [],
            INF = 2 ** 31 - 1;
        let head = 0;

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (grid[i][j] === 0) {
                    chestPost.push([i, j]);
                }
            }
        }

        while (head < chestPost.length) {
            const [i, j] = chestPost[head++];
            const dir = [
                [-1, 0],
                [1, 0],
                [0, -1],
                [0, 1],
            ];
            for (const [nr, nc] of dir) {
                const r = i + nr,
                    c = j + nc;
                if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] != INF) {
                    continue;
                }
                grid[r][c] = grid[i][j] + 1;
                chestPost.push([r, c]);
            }
        }
    }
}
