from flask import Blueprint, make_response, jsonify
from flask_restful import Api, Resource
from flask_jwt_extended import jwt_required, get_jwt_identity

api = Blueprint("api", __name__)
api_rest = Api(api)

class Home(Resource):
    @jwt_required()
    def get(self):

        email = get_jwt_identity()

        return {"message": "Welcome to the Code Challenge API " + email}, 200

api_rest.add_resource(Home, "/")    