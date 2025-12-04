from typing import List
import pandas as pd
from domain.ports import TagAnalyzer
from domain.grant import Grant
from domain.tag import Tag

class PandasTagAnalyzer(TagAnalyzer):
    def analyze(self, grant: Grant, available_tags: List[Tag]) -> List[Tag]:
        if not available_tags:
            return []
            
        tags_df = pd.DataFrame([{'id': t.id, 'name': t.tag_name} for t in available_tags])
        description = grant.grant_description.lower()
        
        def match_tag(row):
            return row['name'].lower() in description

        matches = tags_df[tags_df.apply(match_tag, axis=1)]
        
        result_tags = [
            Tag(id=row['id'], tag_name=row['name']) 
            for _, row in matches.iterrows()
        ]
        return result_tags

class LLMTagAnalyzer(TagAnalyzer):
    def analyze(self, grant: Grant, available_tags: List[Tag]) -> List[Tag]:
        print(f"LLM Analysis for grant: {grant.grant_name}")
        return [] 
