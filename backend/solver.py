"""
Peg Solitaire Solver using Backtracking Algorithm with Optimizations
"""

class PegSolitaireSolver:
    def __init__(self):
        # Initial board configuration
        self.initial_board = [
            [2, 2, 1, 1, 1, 2, 2],
            [2, 2, 1, 1, 1, 2, 2],
            [1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 0, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1],
            [2, 2, 1, 1, 1, 2, 2],
            [2, 2, 1, 1, 1, 2, 2]
        ]

        self.solution_steps = []
        self.memo = {}  # Memoization for board states

    def copy_board(self, board):
        """Create a deep copy of the board"""
        return [row[:] for row in board]

    def board_to_tuple(self, board):
        """Convert board to hashable tuple for memoization"""
        return tuple(tuple(row) for row in board)

    def apply_move(self, board, move):
        """Apply a move to the board and return new board state"""
        new_board = self.copy_board(board)
        from_row, from_col = move['from']
        over_row, over_col = move['over']
        to_row, to_col = move['to']

        new_board[from_row][from_col] = 0
        new_board[over_row][over_col] = 0
        new_board[to_row][to_col] = 1

        return new_board

    def get_possible_moves(self, board):
        """Get all valid moves for current board state"""
        moves = []
        directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

        for row in range(7):
            for col in range(7):
                if board[row][col] == 1:
                    for dr, dc in directions:
                        mid_row, mid_col = row + dr, col + dc
                        end_row, end_col = row + 2*dr, col + 2*dc

                        if (0 <= mid_row < 7 and 0 <= mid_col < 7 and
                            0 <= end_row < 7 and 0 <= end_col < 7 and
                            board[mid_row][mid_col] == 1 and
                            board[end_row][end_col] == 0):

                            moves.append({
                                'from': (row, col),
                                'over': (mid_row, mid_col),
                                'to': (end_row, end_col)
                            })

        return moves

    def is_solved(self, board):
        """Check if board is solved (1 peg in center)"""
        peg_count = sum(1 for row in board for cell in row if cell == 1)
        return peg_count == 1 and board[3][3] == 1

    def solve(self, board=None, moves=None):
        """Solve using backtracking with memoization"""
        if board is None:
            board = self.initial_board
            moves = []

        if self.is_solved(board):
            self.solution_steps = moves
            return True

        # Memoization
        board_tuple = self.board_to_tuple(board)
        if board_tuple in self.memo:
            return False

        possible_moves = self.get_possible_moves(board)

        if not possible_moves:
            self.memo[board_tuple] = False
            return False

        for move in possible_moves:
            new_board = self.apply_move(board, move)
            if self.solve(new_board, moves + [move]):
                return True

        self.memo[board_tuple] = False
        return False

    def get_solution_with_moves(self):
        """Get solution with board states and move descriptions"""
        result = [{
            'step': 0,
            'board': self.copy_board(self.initial_board),
            'move': None,
            'description': 'Initial board state - 32 pegs'
        }]

        current_board = self.copy_board(self.initial_board)

        for i, move in enumerate(self.solution_steps, 1):
            current_board = self.apply_move(current_board, move)

            from_pos = move['from']
            to_pos = move['to']

            description = f"Move peg from row {from_pos[0]}, col {from_pos[1]} to row {to_pos[0]}, col {to_pos[1]}"

            result.append({
                'step': i,
                'board': self.copy_board(current_board),
                'move': move,
                'description': description
            })

        return result


def main():
    """Test the solver"""
    print("Solving Peg Solitaire...")
    solver = PegSolitaireSolver()

    import time
    start = time.time()

    if solver.solve():
        elapsed = time.time() - start
        print(f"✓ Solution found with {len(solver.solution_steps)} moves in {elapsed:.2f} seconds!")

        solution = solver.get_solution_with_moves()

        print("\nInitial board:")
        for row in solution[0]['board']:
            print(' '.join(str(cell) for cell in row))

        print(f"\nFinal board:")
        for row in solution[-1]['board']:
            print(' '.join(str(cell) for cell in row))

        final_pegs = sum(cell == 1 for row in solution[-1]['board'] for cell in row)
        print(f"\nFinal peg count: {final_pegs}")

        if final_pegs == 1 and solution[-1]['board'][3][3] == 1:
            print("✓ Solution is VALID!")
    else:
        print("✗ No solution found")


if __name__ == "__main__":
    main()
