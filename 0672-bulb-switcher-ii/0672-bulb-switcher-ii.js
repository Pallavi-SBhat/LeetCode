/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function(n, p) {
    const table = [
        [1, 1, 1, 1],
        [1, 2, 2, 2],
        [1, 3, 4, 4],
        [1, 4, 7, 8],
    ]

    return table[Math.min(n, 3)][Math.min(p, 3)]
};