from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2

app = Flask(__name__)
CORS(app)

# Connect to PostgreSQL database
conn = psycopg2.connect(
    database="employee_directory", 
    user="postgres", 
    password="Ravi@143", 
    host="localhost", 
    port="5432"
)
cur = conn.cursor()

@app.route('/employees', methods=['GET'])
def get_employees():
    cur.execute("SELECT id, name, email, department FROM employees")
    rows = cur.fetchall()
    # Correct mapping for row tuples
    employees = [{"id": r[0], "name": r[1], "email": r[2], "department": r[3]} for r in rows]
    return jsonify(employees)

@app.route('/employees', methods=['POST'])
def add_employee():
    data = request.json
    cur.execute(
        "INSERT INTO employees (name, email, department) VALUES (%s, %s, %s) RETURNING id", 
        (data['name'], data['email'], data['department'])
    )
    new_id = cur.fetchone()[0]
    conn.commit()
    return jsonify({"id": new_id}), 201

@app.route('/employees/<int:id>', methods=['PUT'])
def update_employee(id):
    data = request.json
    cur.execute(
        "UPDATE employees SET name = %s, email = %s, department = %s WHERE id = %s", 
        (data['name'], data['email'], data['department'], id)
    )
    conn.commit()
    return jsonify({"status": "success"})

@app.route('/employees/<int:id>', methods=['DELETE'])
def delete_employee(id):
    cur.execute("DELETE FROM employees WHERE id = %s", (id,))
    conn.commit()
    return jsonify({"status": "deleted"})

if __name__ == "__main__":
    app.run(debug=True)
