"""Provide enums that note country data.

Created: 18.05.2025
@author: Max Weise
"""

from enum import StrEnum, auto


class CountriesLongNames(StrEnum):
    ALBANIA = auto()
    AUSTRIA = auto()
    BELGIUM = auto()
    BULGARIA = auto()
    CROATIA = auto()
    CYPRUS = auto()
    CZECHIA = auto()
    DENMARK = auto()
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
    SLOVAKIA = auto()
    SPAIN = auto()
    SWEDEN = auto()
    SWISS = auto()
    TURKEY = auto()
    UK = auto()
    UKRAINA = auto()


class CountryShortNames(StrEnum):
    ALBANIA = "AL"
    AUSTRIA = "AT"
    BELGIUM = "BE"
    BULGARIA = "BG"
    SWISS = "CH"
    CYPRUS = "CY"
    CZECHIA = "CZ"
    GERMANY_1 = "DE"
    GERMANY_2 = "DE"
    DENMARK = "DK"
    ESTONIA = "EE"
    SPAIN = "ES"
    FINLAND = "FI"
    FRANCE = "FR"
    UK = "GB"
    GEORGIA = "GE"
    GREECE = "GR"
    CROATIA = "HR"
    HUNGARY = "HU"
    IRELAND = "IE"
    ICELAND = "IS"
    ISRAEL = "IL"
    ITALY = "IT"
    LITHUANIA_1 = "LT"
    LITHUANIA_2 = "LT"
    LITHUANIA_3 = "LT"
    LUXEMBOURG = "LU"
    LATVIA = "LV"
    MONTENEGRO = "ME"
    NORTH_MACEDONIA = "MK"
    NETHERLANDS = "NL"
    NORWAY = "NO"
    POLAND = "PL"
    PORTUGAL = "PT"
    ROMANIA = "RO"
    SERBIA = "RS"
    RUSSIA = "RU"
    SWEDEN = "SE"
    SLOVENIA = "SI"
    SLOVAKIA = "SK"
    TURKEY = "TR"
    UKRAINA = "UA"
    KOSOVO = "XK"

    @staticmethod
    def get_country_short_name(country: CountriesLongNames) -> "CountryShortNames":
        c = {
            CountriesLongNames.ALBANIA: CountryShortNames.ALBANIA,
            CountriesLongNames.AUSTRIA: CountryShortNames.AUSTRIA,
            CountriesLongNames.BELGIUM: CountryShortNames.BELGIUM,
            CountriesLongNames.BULGARIA: CountryShortNames.BULGARIA,
            CountriesLongNames.CROATIA: CountryShortNames.CROATIA,
            CountriesLongNames.CYPRUS: CountryShortNames.CYPRUS,
            CountriesLongNames.CZECHIA: CountryShortNames.CZECHIA,
            CountriesLongNames.DENMARK: CountryShortNames.DENMARK,
            CountriesLongNames.ESTONIA: CountryShortNames.ESTONIA,
            CountriesLongNames.FINLAND: CountryShortNames.FINLAND,
            CountriesLongNames.FRANCE: CountryShortNames.FRANCE,
            CountriesLongNames.GERMANY_1: CountryShortNames.GERMANY_1,
            CountriesLongNames.GERMANY_2: CountryShortNames.GERMANY_2,
            CountriesLongNames.GEORGIA: CountryShortNames.GEORGIA,
            CountriesLongNames.GREECE: CountryShortNames.GREECE,
            CountriesLongNames.HUNGARY: CountryShortNames.HUNGARY,
            CountriesLongNames.ICELAND: CountryShortNames.ICELAND,
            CountriesLongNames.IRELAND: CountryShortNames.IRELAND,
            CountriesLongNames.ISRAEL: CountryShortNames.ISRAEL,
            CountriesLongNames.ITALY: CountryShortNames.ITALY,
            CountriesLongNames.KOSOVO: CountryShortNames.KOSOVO,
            CountriesLongNames.LATVIA: CountryShortNames.LATVIA,
            CountriesLongNames.LITHUANIA_1: CountryShortNames.LITHUANIA_1,
            CountriesLongNames.LITHUANIA_2: CountryShortNames.LITHUANIA_2,
            CountriesLongNames.LITHUANIA_3: CountryShortNames.LITHUANIA_3,
            CountriesLongNames.MONTENEGRO: CountryShortNames.MONTENEGRO,
            CountriesLongNames.NORTH_MACEDONIA: CountryShortNames.NORTH_MACEDONIA,
            CountriesLongNames.LUXEMBOURG: CountryShortNames.LUXEMBOURG,
            CountriesLongNames.NETHERLANDS: CountryShortNames.NETHERLANDS,
            CountriesLongNames.NORWAY: CountryShortNames.NORWAY,
            CountriesLongNames.POLAND: CountryShortNames.POLAND,
            CountriesLongNames.PORTUGAL: CountryShortNames.PORTUGAL,
            CountriesLongNames.ROMANIA: CountryShortNames.ROMANIA,
            CountriesLongNames.RUSSIA: CountryShortNames.RUSSIA,
            CountriesLongNames.SERBIA: CountryShortNames.SERBIA,
            CountriesLongNames.SLOVENIA: CountryShortNames.SLOVENIA,
            CountriesLongNames.SLOVAKIA: CountryShortNames.SLOVAKIA,
            CountriesLongNames.SPAIN: CountryShortNames.SPAIN,
            CountriesLongNames.SWEDEN: CountryShortNames.SWEDEN,
            CountriesLongNames.SWISS: CountryShortNames.SWISS,
            CountriesLongNames.TURKEY: CountryShortNames.TURKEY,
            CountriesLongNames.UK: CountryShortNames.UK,
            CountriesLongNames.UKRAINA: CountryShortNames.UKRAINA,
        }
        cn = c.get(country)

        if cn is None:
            raise KeyError("Key not found")

        return cn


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
    def get_column_name(country: CountriesLongNames) -> "VotedForColumnName":
        c = {
            CountriesLongNames.AUSTRIA: VotedForColumnName.AUSTRIA,
            CountriesLongNames.BELGIUM: VotedForColumnName.BELGIUM,
            CountriesLongNames.CROATIA: VotedForColumnName.CROATIA,
            CountriesLongNames.CYPRUS: VotedForColumnName.CYPRUS,
            CountriesLongNames.FINLAND: VotedForColumnName.FINLAND,
            CountriesLongNames.FRANCE: VotedForColumnName.FRANCE,
            CountriesLongNames.GERMANY_1: VotedForColumnName.GERMANY_1,
            CountriesLongNames.GERMANY_2: VotedForColumnName.GERMANY_2,
            CountriesLongNames.GREECE: VotedForColumnName.GREECE,
            CountriesLongNames.HUNGARY: VotedForColumnName.HUNGARY,
            CountriesLongNames.ICELAND: VotedForColumnName.ICELAND,
            CountriesLongNames.IRELAND: VotedForColumnName.IRELAND,
            CountriesLongNames.ITALY: VotedForColumnName.ITALY,
            CountriesLongNames.LITHUANIA_1: VotedForColumnName.LITHUANIA_1,
            CountriesLongNames.LITHUANIA_2: VotedForColumnName.LITHUANIA_2,
            CountriesLongNames.LITHUANIA_3: VotedForColumnName.LITHUANIA_3,
            CountriesLongNames.NETHERLANDS: VotedForColumnName.NETHERLANDS,
            CountriesLongNames.NORWAY: VotedForColumnName.NORWAY,
            CountriesLongNames.POLAND: VotedForColumnName.POLAND,
            CountriesLongNames.PORTUGAL: VotedForColumnName.PORTUGAL,
            CountriesLongNames.SERBIA: VotedForColumnName.SERBIA,
            CountriesLongNames.SLOVENIA: VotedForColumnName.SLOVENIA,
            CountriesLongNames.SPAIN: VotedForColumnName.SPAIN,
            CountriesLongNames.SWEDEN: VotedForColumnName.SWEDEN,
            CountriesLongNames.SWISS: VotedForColumnName.SWISS,
            CountriesLongNames.UK: VotedForColumnName.UK,
        }
        cn = c.get(country)

        if cn is None:
            raise KeyError("Key not found")

        return cn
