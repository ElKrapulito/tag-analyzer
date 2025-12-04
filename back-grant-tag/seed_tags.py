import os
import json
import uuid
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

def seed_db():
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
    DB_NAME = os.getenv("DB_NAME", "grant_tagging_db")
    
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    
    # Load seed data
    seed_file = os.path.join(os.path.dirname(__file__), 'seed', 'seed.json')
    with open(seed_file, 'r') as f:
        data = json.load(f)
    
    seed_data = data['seed']
    raw_tags = seed_data['tags']
    raw_grants = seed_data['grants']
    
    # 1. Process and Insert Tags
    print("Seeding Tags...")
    tag_map = {} # name -> tag_doc
    tag_docs = []
    
    for tag_name in raw_tags:
        # Check if tag already exists in map to avoid duplicates if any
        if tag_name not in tag_map:
            tag_doc = {
                "id": str(uuid.uuid4()),
                "tag_name": tag_name
            }
            tag_map[tag_name] = tag_doc
            tag_docs.append(tag_doc)
            
    db.tags.delete_many({})
    if tag_docs:
        db.tags.insert_many(tag_docs)
    print(f"Seeded {len(tag_docs)} tags.")
    
    # 2. Process and Insert Grants
    print("Seeding Grants...")
    grant_docs = []
    
    for g in raw_grants:
        grant_tags = []
        for t_name in g.get('tags', []):
            if t_name in tag_map:
                grant_tags.append(tag_map[t_name])
            else:
                # If a grant has a tag not in the master list, create it on the fly or warn
                # For now, let's create it
                print(f"Warning: Tag '{t_name}' in grant '{g['grant_name']}' not found in master tag list. Creating it.")
                new_tag = {"id": str(uuid.uuid4()), "tag_name": t_name}
                tag_map[t_name] = new_tag
                db.tags.insert_one(new_tag)
                grant_tags.append(new_tag)
                
        grant_doc = {
            "id": str(uuid.uuid4()),
            "grant_name": g['grant_name'],
            "grant_description": g['grant_description'],
            "tags": grant_tags
        }
        grant_docs.append(grant_doc)
        
    db.grants.delete_many({})
    if grant_docs:
        db.grants.insert_many(grant_docs)
    print(f"Seeded {len(grant_docs)} grants.")

if __name__ == "__main__":
    seed_db()

