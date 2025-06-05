from flask import Flask, request, jsonify
import jwt
import os
from dotenv import load_dotenv
from datetime import datetime, timedelta

app = Flask(__name__)

# Load JWT secret from environment variables
JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'cosdensolutions')

# Mock user database (replace with a real database)
users = []

# Helper function to generate access tokens
def generate_access_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.utcnow() + timedelta(minutes=15)  # Access token expires in 15 minutes
    }
    return jwt.encode(payload, JWT_SECRET_KEY, algorithm='HS256')

# Login endpoint
@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    # Mock authentication (replace with real logic)
    user = next((u for u in users if u['email'] == email and u['password'] == password), None)
    if not user:
        return jsonify({'message': 'Invalid email or password'}), 401

    access_token = generate_access_token(user['id'])
    return jsonify({'accessToken': access_token})

# Sign-up endpoint
@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    # Mock user creation (replace with real logic)
    user_id = len(users) + 1
    users.append({'id': user_id, 'email': email, 'password': password})

    access_token = generate_access_token(user_id)
    return jsonify({'accessToken': access_token})

if __name__ == '__main__':
    app.run(debug=True)    