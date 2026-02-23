# app.py
# Main Flask application for Smart IoT Health Monitoring System

from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
import json
from datetime import datetime
from config import DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, SECRET_KEY, DEBUG

app = Flask(__name__)
app.config['SECRET_KEY'] = SECRET_KEY
CORS(app)  # Enable CORS for all routes

def get_db_connection():
    """Establish and return a database connection."""
    try:
        connection = mysql.connector.connect(
            host=DB_HOST,
            user=DB_USER,
            password=DB_PASSWORD,
            database=DB_NAME
        )
        return connection
    except Error as e:
        print(f"Error connecting to MySQL: {e}")
        return None

@app.route('/api/data', methods=['POST'])
def receive_data():
    """API endpoint to receive sensor data from ESP32 via HTTP POST."""
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['heart_rate', 'temperature', 'spo2']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400

        # Validate data types
        try:
            heart_rate = float(data['heart_rate'])
            temperature = float(data['temperature'])
            spo2 = float(data['spo2'])
        except (ValueError, TypeError):
            return jsonify({'error': 'Invalid data types. All values must be numbers.'}), 400

        # Insert data into database
        connection = get_db_connection()
        if connection is None:
            return jsonify({'error': 'Database connection failed'}), 500

        cursor = connection.cursor()
        insert_query = """
        INSERT INTO health_data (heart_rate, temperature, spo2)
        VALUES (%s, %s, %s)
        """
        cursor.execute(insert_query, (heart_rate, temperature, spo2))
        connection.commit()
        cursor.close()
        connection.close()

        return jsonify({'message': 'Data received successfully', 'status': 'success'}), 201

    except Exception as e:
        print(f"Error processing data: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/data', methods=['GET'])
def get_data():
    """API endpoint to retrieve the last 50 health data records."""
    try:
        connection = get_db_connection()
        if connection is None:
            return jsonify({'error': 'Database connection failed'}), 500

        cursor = connection.cursor(dictionary=True)
        select_query = """
        SELECT id, heart_rate, temperature, spo2, timestamp
        FROM health_data
        ORDER BY timestamp DESC
        LIMIT 50
        """
        cursor.execute(select_query)
        records = cursor.fetchall()
        cursor.close()
        connection.close()

        # Convert timestamp to string for JSON serialization
        for record in records:
            record['timestamp'] = record['timestamp'].isoformat()

        return jsonify(records), 200

    except Exception as e:
        print(f"Error retrieving data: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/dashboard')
def dashboard():
    """Render the dashboard HTML page."""
    return render_template('dashboard.html')

@app.route('/')
def index():
    """Redirect root to dashboard."""
    return render_template('dashboard.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=DEBUG)