"""Provide enums that note country data.

Created: 18.05.2025
@author: Max Weise
"""

from enum import StrEnum, auto


class Countries(StrEnum):
    ALBANIA = auto()
    AUSTRIA = auto()
    BELGIUM = auto()
    BULGARIA = auto()
    CROATIA = auto()
    CYPRUS = auto()
    CZECHIA = auto()
    ESTONIA = auto()
    FINLAND = auto()
    FRANCE = auto()
    GERMANY_1 = auto()
    GERMANY_2 = auto()
    GEORGIA = auto()
    GREECE = auto()
    HUNGARY = auto()
    ICELAND = auto()
    IRELAND = auto()
    ISRAEL = auto()
    ITALY = auto()
    KOSOVO = auto()
    LATVIA = auto()
    LITHUANIA_1 = auto()
    LITHUANIA_2 = auto()
    LITHUANIA_3 = auto()
    MONTENEGRO = auto()
    NORTH_MACEDONIA = auto()
    LUXEMBOURG = auto()
    NETHERLANDS = auto()
    NORWAY = auto()
    POLAND = auto()
    PORTUGAL = auto()
    ROMANIA = auto()
    RUSSIA = auto()
    SERBIA = auto()
    SLOVENIA = auto()
    SPAIN = auto()
    SWEDEN = auto()
    SWISS = auto()
    TURKEY = auto()
    UK = auto()
    UKRAINA = auto()

    @staticmethod
    def get_country_name(key: str) -> "Countries":
        """Get the country name from the ess naming scheme.

        Args:
            key (str): The short representation of country names from the
                ess data set.

        Returns:
            An enum item that corresponds to the given name.
        """
        _countries = {
            "AL": "albania",
            "AT": "austria",
            "BE": "belgium",
            "BG": "bulgaria",
            "CH": "switzerland",
            "CY": "cyprus",
            "CZ": "czechia",
            "DE": "germany",
            "DK": "denmark",
            "EE": "estonia",
            "ES": "spain",
            "FI": "finland",
            "FR": "france",
            "GB": "united kingdom",
            "GE": "georgia",
            "GR": "greece",
            "HR": "croatia",
            "HU": "hungary",
            "IE": "ireland",
            "IS": "iceland",
            "IL": "israel",
            "IT": "italy",
            "LT": "lithuania",
            "LU": "luxembourg",
            "LV": "latvia",
            "ME": "montenegro",
            "MK": "north macedonia",
            "NL": "netherlands",
            "NO": "norway",
            "PL": "poland",
            "PT": "portugal",
            "RO": "romania",
            "RS": "serbia",
            "RU": "russian federation",
            "SE": "sweden",
            "SI": "slovenia",
            "SK": "slovakia",
            "TR": "turkey",
            "UA": "ukraine",
            "XK": "kosovo",
        }
        cn = _countries.get(key)

        if cn is None:
            raise KeyError("Key not found")

        return Countries(cn)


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
    NETHERLANDS = "prtvtinl"
    NORWAY = "prtvtcno"
    POLAND = "prtvtfpl"
    PORTUGAL = "prtvtept"
    SERBIA = "prtvtbrs"
    SLOVENIA = "prtvtgsi"
    SPAIN = "prtvtges"
    SWEDEN = "prtvtdse"
    SWISS = "prtvthch"
    UK = "prtvtdgb"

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
            Countries.NETHERLANDS: VotedForColumnName.NETHERLANDS,
            Countries.NORWAY: VotedForColumnName.NORWAY,
            Countries.POLAND: VotedForColumnName.POLAND,
            Countries.PORTUGAL: VotedForColumnName.PORTUGAL,
            Countries.SERBIA: VotedForColumnName.SERBIA,
            Countries.SLOVENIA: VotedForColumnName.SLOVENIA,
            Countries.SPAIN: VotedForColumnName.SPAIN,
            Countries.SWEDEN: VotedForColumnName.SWEDEN,
            Countries.SWISS: VotedForColumnName.SWISS,
            Countries.UK: VotedForColumnName.UK,
        }
        cn = c.get(country)

        if cn is None:
            raise KeyError("Key not found")

        return cn
