"""
Flask API server for Peg Solitaire Solver
"""

from flask import Flask, jsonify
from flask_cors import CORS
from solver import PegSolitaireSolver

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Cache the solution
solver = PegSolitaireSolver()
solution_cache = None


def get_solution():
    """Get or compute the solution"""
    global solution_cache

    if solution_cache is None:
        print("Computing solution... This may take 30-60 seconds.")
        import time
        start = time.time()

        if solver.solve():
            elapsed = time.time() - start
            solution_cache = solver.get_solution_with_moves()
            print(f"✓ Solution computed in {elapsed:.2f}s: {len(solution_cache)} steps ({len(solver.solution_steps)} moves)")
        else:
            print("✗ No solution found!")
            solution_cache = []

    return solution_cache


@app.route('/api/solution', methods=['GET'])
def get_full_solution():
    """Get the complete solution with all steps"""
    try:
        solution = get_solution()

        return jsonify({
            'success': True,
            'total_steps': len(solution),
            'steps': solution
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/solution/<int:step>', methods=['GET'])
def get_solution_step(step):
    """Get a specific step of the solution"""
    try:
        solution = get_solution()

        if step < 0 or step >= len(solution):
            return jsonify({
                'success': False,
                'error': f'Step {step} out of range (0-{len(solution)-1})'
            }), 400

        return jsonify({
            'success': True,
            'step': solution[step],
            'current_step_number': step,
            'total_steps': len(solution)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Peg Solitaire API is running'
    })


if __name__ == '__main__':
    print("Starting Peg Solitaire API server...")
    print("Computing initial solution...")
    get_solution()  # Pre-compute solution on startup
    print("Server ready!")
    app.run(debug=True, host='0.0.0.0', port=5000)
