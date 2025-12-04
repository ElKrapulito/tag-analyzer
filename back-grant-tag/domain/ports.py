from abc import ABC, abstractmethod
from typing import List
from .grant import Grant
from .tag import Tag

class TagAnalyzer(ABC):
    @abstractmethod
    def analyze(self, grant: Grant, available_tags: List[Tag]) -> List[Tag]:
        pass

class GrantRepository(ABC):
    @abstractmethod
    def save(self, grant: Grant) -> None:
        pass

    @abstractmethod
    def find_by_id(self, grant_id: str) -> Grant:
        pass

    @abstractmethod
    def find_all(self) -> List[Grant]:
        pass

class TagRepository(ABC):
    @abstractmethod
    def get_all_tags(self) -> List[Tag]:
        pass
