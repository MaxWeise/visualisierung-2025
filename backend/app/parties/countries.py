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
    GREECE = auto()
    HUNGARY = auto()
    ICELAND = auto()
    IRELAND = auto()
    ITALY = auto()
    LITHUANIA_1 = auto()
    LITHUANIA_2 = auto()
    LITHUANIA_3 = auto()


class VotedForColumnName(StrEnum):
    AUSTRIA = "prtvtdat"
    BELGIUM = "prtvtebe"
    CROATIA = "prtvtchr"
    CYPRUS = "prtvtccy"
    FINLAND = "prtvtffi"
    FRANCE = "prtvtffr"
    GERMANY_1 = "prtvgde1"
    GERMANY_2 = "prtvgde2"
    GREECE = "prtvtegr"
    HUNGARY = "prtvthhu"
    ICELAND = "prtvteis"
    IRELAND = "prtvteie"
    ITALY = "prtvteit"
    LITHUANIA_1 = "prtvclt1"
    LITHUANIA_2 = "prtvclt2"
    LITHUANIA_3 = "prtvclt3"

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
            Countries.GREECE: VotedForColumnName.GREECE,
            Countries.HUNGARY: VotedForColumnName.HUNGARY,
            Countries.ICELAND: VotedForColumnName.ICELAND,
            Countries.IRELAND: VotedForColumnName.IRELAND,
            Countries.ITALY: VotedForColumnName.ITALY,
            Countries.LITHUANIA_1: VotedForColumnName.LITHUANIA_1,
            Countries.LITHUANIA_2: VotedForColumnName.LITHUANIA_2,
            Countries.LITHUANIA_3: VotedForColumnName.LITHUANIA_3,
        }
        cn = c.get(country)

        if cn is None:
            raise KeyError("Key not found")

        return cn
