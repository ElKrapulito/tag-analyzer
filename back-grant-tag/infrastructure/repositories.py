from typing import List
from pymongo import MongoClient
from domain.ports import GrantRepository, TagRepository
from domain.grant import Grant
from domain.tag import Tag

class MongoGrantRepository(GrantRepository):
    def __init__(self, db):
        self.collection = db.grants

    def save(self, grant: Grant) -> None:
        grant_dict = {
            "id": grant.id,
            "grant_name": grant.grant_name,
            "grant_description": grant.grant_description,
            "tags": [{"id": t.id, "tag_name": t.tag_name} for t in grant.tags]
        }
        self.collection.update_one(
            {"id": grant.id}, 
            {"$set": grant_dict}, 
            upsert=True
        )

    def find_by_id(self, grant_id: str) -> Grant:
        data = self.collection.find_one({"id": grant_id})
        if not data:
            return None
        
        tags = [Tag(id=t['id'], tag_name=t['tag_name']) for t in data.get('tags', [])]
        return Grant(
            id=data['id'],
            grant_name=data['grant_name'],
            grant_description=data['grant_description'],
            tags=tags
        )

    def find_all(self) -> List[Grant]:
        cursor = self.collection.find()
        grants = []
        for data in cursor:
            tags = [Tag(id=t['id'], tag_name=t['tag_name']) for t in data.get('tags', [])]
            grants.append(Grant(
                id=data['id'],
                grant_name=data['grant_name'],
                grant_description=data['grant_description'],
                tags=tags
            ))
        return grants

class MongoTagRepository(TagRepository):
    def __init__(self, db):
        self.collection = db.tags

    def get_all_tags(self) -> List[Tag]:
        cursor = self.collection.find()
        return [Tag(id=doc['id'], tag_name=doc['tag_name']) for doc in cursor]
