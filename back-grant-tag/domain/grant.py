from dataclasses import dataclass, field
from typing import List
from .tag import Tag

@dataclass
class Grant:
    id: str
    grant_name: str
    grant_description: str
    tags: List[Tag] = field(default_factory=list)