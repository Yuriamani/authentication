from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, create_refresh_token, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from flask_restful import Api, Resource
from . import db
from .models import User
from .utils import validate_request_data, handle_error
from datetime import datetime, timedelta

auth = Blueprint('auth', __name__)
api = Api(auth)
expires_delta = timedelta(minutes=15)
refresh_expires_delta = timedelta(days=7)

class UserLogin(Resource):
    def post(self):
        email = request.json.get("email", None)
        password = request.json.get("password", None)
        
        if email != "test" or password != "test":
            return {"msg": "Bad username or password"}, 401
        
        access_token = create_access_token(identity=email)
        return {"access_token": access_token}, 200


class UserSignUp(Resource):
    def post(self):
        data = request.json
        required_fields = ['email', 'password']
        if not validate_request_data(data, required_fields):
            return handle_error('Missing required fields', 400)
        
        email = data.get('email')
        password = data.get('password')
        # role = data.get('role', 'user')  # Default role is 'user'

        # if role not in ['user', 'admin']:
        #     return handle_error('Invalid role', 400)

        if User.query.filter_by(email=email).first():
            return {'message': 'User already exists'}, 400
        
        try:
            new_user = User(
                email=email,
                # role=role,
                #username=data['username'],
                password_hash=generate_password_hash(password, method='pbkdf2:sha256')
            )
            db.session.add(new_user)
            db.session.commit()
            
            # return {'message': 'Account Created'}, 201
            access_token = create_access_token(identity=email,  expires_delta=expires_delta)
            refresh_token = create_refresh_token(identity=email, expires_delta=refresh_expires_delta)

                # Set the refresh token in an HTTP-only cookie
            response = jsonify({'access_token': access_token})
            response.set_cookie('refresh_token', refresh_token, httponly=True, secure=True, samesite='Lax')
            return {'access_token': access_token}, 200
        
        except Exception as e:
            db.session.rollback()
            return handle_error(f"An error occurred: {str(e)}", 500)

# class UserLogin(Resource):
#     def post(self):
#         data = request.json
#         required_fields = ['email', 'password']
#         if not validate_request_data(data, required_fields):
#             return handle_error('Missing required fields', 400)
            
#         email = data.get('email')
#         password = data.get('password')

#         user = User.query.filter_by(email=email).first()
#         if user:
#             if check_password_hash(user.password_hash, password):
#                 user_info = {
#                     "id": user.id,
#                     "password": user.password_hash,
#                     "email": user.email
#                     # "role": user.role
#                 }
#                 access_token = create_access_token(identity=user_info, expires_delta=expires_delta)
#                 refresh_token = create_refresh_token(identity=user_info, expires_delta=refresh_expires_delta)

#                 # Set the refresh token in an HTTP-only cookie
#                 response = jsonify({'access_token': access_token})
#                 response.set_cookie('refresh_token', refresh_token, httponly=True, secure=True, samesite='Lax')
#                 return {'access_token': access_token}, 200
#             else:
#                 return {'error': 'Incorrect password'}, 401
#         else:
#             return {'error': 'Email does not exist'}, 404

class UserLogout(Resource):
    @jwt_required()
    def post(self):
        response = jsonify({'message': 'Successfully logged out'})
        response.set_cookie('refresh_token', '', httponly=True, expires=0)  # Clear the cookie
        return response, 200

class RefreshToken(Resource):
    @jwt_required(refresh=True)
    def post(self):
        current_user = get_jwt_identity()
        new_access_token = create_access_token(identity=current_user)
        return {'access_token': new_access_token}, 200

api.add_resource(UserSignUp, '/signup')
api.add_resource(UserLogin, '/login')
api.add_resource(UserLogout, '/logout')
api.add_resource(RefreshToken, '/refresh')