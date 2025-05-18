"""Provide enums that note country data.

Created: 18.05.2025
@author: Max Weise
"""

from enum import StrEnum


class Countries(StrEnum):
    AUSTRIA = "Austria"


class VotedForColumnName(StrEnum):
    AUSTRIA = "prtvtdat"
