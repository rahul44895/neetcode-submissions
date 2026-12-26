class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x, n) {
        const calcPow = (x, n) => {
            if (n == 0) return 1;
            if (n == 1) return x;
            const half = calcPow(x, Math.floor(n / 2));
            if (n % 2==0) return half * half;
            return half * half * x;
        };
        let pow = Math.abs(n);
        let res = calcPow(x, pow);
        if (n < 0) return 1 / res;
        return res;
    }
}
