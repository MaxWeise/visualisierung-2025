"""Provide enums that note country data.

Created: 18.05.2025
@author: Max Weise
"""

from enum import StrEnum, auto


class Countries(StrEnum):
    AUSTRIA = auto()
    BELGIUM = auto()
    CROATIA = auto()
    CYPRUS = auto()
    FINLAND = auto()


class VotedForColumnName(StrEnum):
    AUSTRIA = "prtvtdat"
    BELGIUM = "prtvtebe"
    CROATIA = "prtvtchr"
    CYPRUS = "prtvtccy"
    FINLAND = "prtvtffi"

    @staticmethod
    def get_column_name(country: Countries) -> "VotedForColumnName":
        c = {
            Countries.AUSTRIA: VotedForColumnName.AUSTRIA,
            Countries.BELGIUM: VotedForColumnName.BELGIUM,
            Countries.CROATIA: VotedForColumnName.CROATIA,
            Countries.CYPRUS: VotedForColumnName.CYPRUS,
            Countries.FINLAND: VotedForColumnName.FINLAND,
        }
        cn = c.get(country)

        if cn is None:
            raise KeyError("Key not found")

        return cn
