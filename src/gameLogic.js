// The snakes & ladders definitions: [from, to]
export const SNAKES_LADDERS = [
  [2, 38],
  [7, 14],
  [8, 31],
  [15, 26],
  [28, 84],
  [16, 6],
  [40, 11],
  [62, 19],
  [64, 60],
  [99, 80],
];

/**
 * Build a lookup map  { sourceSquare -> destinationSquare }
 */
export function buildLookup(pairs) {
  const map = {};
  for (const [from, to] of pairs) {
    map[from] = to;
  }
  return map;
}

/**
 * Determine whether a pair is a snake (goes backward) or a ladder (goes forward).
 */
export function isSnake(from, to) {
  return to < from;
}

/**
 * Convert a 1‑based square index to the [row, col] position on the visual grid.
 * Row 0 = top of the grid (squares 91‑100), Row 9 = bottom (squares 1‑10).
 * Columns follow serpentine order:
 *   - Even rows from bottom (row 9, 7, 5, …) go left→right
 *   - Odd  rows from bottom (row 8, 6, 4, …) go right→left
 */
export function squareToRowCol(squareIndex) {
  const zeroIndex = squareIndex - 1; // 0‑based
  const rowFromBottom = Math.floor(zeroIndex / 10); // 0 = bottom row
  const col = zeroIndex % 10;

  const row = 9 - rowFromBottom; // flip so row 0 = top

  // Serpentine: even rowFromBottom → left-to-right, odd → right-to-left
  const visualCol = rowFromBottom % 2 === 0 ? col : 9 - col;

  return { row, col: visualCol };
}

/**
 * Build the board as a 2D array [row][col] where each cell holds its square index.
 * This makes rendering straightforward.
 */
export function buildBoard() {
  const board = Array.from({ length: 10 }, () => Array(10).fill(0));

  for (let sq = 1; sq <= 100; sq++) {
    const { row, col } = squareToRowCol(sq);
    board[row][col] = sq;
  }

  return board;
}

/**
 * Position display text according to the divisibility rules.
 *
 * Divisibility mapping (checked in combination):
 *   3  → "foo"
 *   4  → "baz"
 *   5  → "bar"
 *   7  → "jazz"
 *   9  → "huzz"
 *
 * When the position is divisible by multiple of these, the words are
 * concatenated in the order listed above.
 *
 * Special case: position 0 (not yet on board) just returns "0".
 */
export function getPositionDisplayText(position) {
  if (position === 0) return "0";

  const rules = [
    [3, "foo"],
    [4, "baz"],
    [5, "bar"],
    [7, "jazz"],
    [9, "huzz"],
  ];

  let text = "";
  for (const [divisor, word] of rules) {
    if (position % divisor === 0) {
      text += word;
    }
  }

  return text || String(position);
}
