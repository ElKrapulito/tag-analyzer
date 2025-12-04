from typing import List
from domain.ports import GrantRepository, TagRepository, TagAnalyzer
from domain.grant import Grant
from domain.tag import Tag

class GrantTaggingService:
    def __init__(self, 
                 grant_repo: GrantRepository, 
                 tag_repo: TagRepository, 
                 tag_analyzer: TagAnalyzer):
        self.grant_repo = grant_repo
        self.tag_repo = tag_repo
        self.tag_analyzer = tag_analyzer

    def process_grant(self, grant_data: dict) -> Grant:
        grant = Grant(
            id=grant_data.get('id'),
            grant_name=grant_data.get('grant_name'),
            grant_description=grant_data.get('grant_description')
        )
        
        available_tags = self.tag_repo.get_all_tags()
        
        suggested_tags = self.tag_analyzer.analyze(grant, available_tags)
        grant.tags = suggested_tags
        
        self.grant_repo.save(grant)
        
        return grant

    def list_grants(self) -> List[Grant]:
        return self.grant_repo.find_all()
