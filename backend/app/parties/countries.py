"""Provide enums that note country data.

Created: 18.05.2025
@author: Max Weise
"""

from enum import StrEnum, auto


class Countries(StrEnum):
    AUSTRIA = auto()


class VotedForColumnName(StrEnum):
    AUSTRIA = "prtvtdat"

    @staticmethod
    def get_column_name(country: Countries) -> "VotedForColumnName":
        c = {Countries.AUSTRIA: VotedForColumnName.AUSTRIA}
        cn = c.get(country)

        if cn is None:
            raise KeyError("Key not found")

        return cn
