import os
from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from application.services import GrantTaggingService
from infrastructure.repositories import MongoGrantRepository, MongoTagRepository
from infrastructure.analyzers import PandasTagAnalyzer, LLMTagAnalyzer
from controller.web import create_grant_blueprint
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__)

    CORS(app, resources={r"/*": {"origins": "*"}})
    # Configuration
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
    DB_NAME = os.getenv("DB_NAME", "grant_tagging_db")
    ANALYZER_TYPE = os.getenv("ANALYZER_TYPE", "pandas")  # 'pandas' or 'llm'

    # Infrastructure
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    
    grant_repo = MongoGrantRepository(db)
    tag_repo = MongoTagRepository(db)
    
    if ANALYZER_TYPE == 'llm':
        analyzer = LLMTagAnalyzer()
    else:
        analyzer = PandasTagAnalyzer()

    # Application Layer
    tagging_service = GrantTaggingService(grant_repo, tag_repo, analyzer)

    # Presentation Layer (Controller)
    app.register_blueprint(create_grant_blueprint(tagging_service))
    
    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000, host='0.0.0.0')

