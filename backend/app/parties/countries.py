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
    FRANCE = auto()
    GERMANY_1 = auto()
    GERMANY_2 = auto()


class VotedForColumnName(StrEnum):
    AUSTRIA = "prtvtdat"
    BELGIUM = "prtvtebe"
    CROATIA = "prtvtchr"
    CYPRUS = "prtvtccy"
    FINLAND = "prtvtffi"
    FRANCE = "prtvtffr"
    GERMANY_1 = "prtvgde1"
    GERMANY_2 = "prtvgde2"

    @staticmethod
    def get_column_name(country: Countries) -> "VotedForColumnName":
        c = {
            Countries.AUSTRIA: VotedForColumnName.AUSTRIA,
            Countries.BELGIUM: VotedForColumnName.BELGIUM,
            Countries.CROATIA: VotedForColumnName.CROATIA,
            Countries.CYPRUS: VotedForColumnName.CYPRUS,
            Countries.FINLAND: VotedForColumnName.FINLAND,
            Countries.FRANCE: VotedForColumnName.FRANCE,
            Countries.GERMANY_1: VotedForColumnName.GERMANY_1,
            Countries.GERMANY_2: VotedForColumnName.GERMANY_2,
        }
        cn = c.get(country)

        if cn is None:
            raise KeyError("Key not found")

        return cn
