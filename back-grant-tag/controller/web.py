from flask import Blueprint, request, jsonify
from application.services import GrantTaggingService

def create_grant_blueprint(service: GrantTaggingService):
    grant_bp = Blueprint('grant_bp', __name__)

    @grant_bp.route('/grants', methods=['POST'])
    def create_and_tag_grant():
        data = request.json
        if not data:
            return jsonify({"error": "No input data provided"}), 400

        try:
            grant = service.process_grant(data)
            return jsonify({
                "id": grant.id,
                "grant_name": grant.grant_name,
                "grant_description": grant.grant_description,
                "tags": [{"id": t.id, "tag_name": t.tag_name} for t in grant.tags]
            }), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @grant_bp.route('/grants', methods=['GET'])
    def list_grants():
        try:
            grants = service.list_grants()
            return jsonify([
                {
                    "id": g.id,
                    "grant_name": g.grant_name,
                    "grant_description": g.grant_description,
                    "tags": [{"id": t.id, "tag_name": t.tag_name} for t in g.tags]
                } for g in grants
            ]), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500

    return grant_bp

