"""Provide functions to handle data between persientence and api layer.

Created: 10.05.2025
@author: Max Weise
"""

import pathlib
from typing import Any
import pandas as pd

from app.parties import countries, parties


def get_party_information(excel_file: pathlib.Path) -> pd.DataFrame | None:
    """Get information about political parties from an excel file.

    Args:
        file_ (str | pathlib.Path): Path to an exel file.
            Accepts strings, but will cast the string to

    Returns:
        The data from the excel file as dataframe.

    Raises:
        FileNotFoundError: The file specified by the path does not exist.
    """
    if not excel_file.exists():
        raise FileNotFoundError(f"This file could not be found: {excel_file}")

    df = pd.read_excel(excel_file)
    return df


def get_political_orientation_by_country(
    data_frame: pd.DataFrame,
    country: countries.CountriesLongNames,
) -> dict[str, dict[str, float] | None]:
    """Provide for each country the percentage of political orientation.

    Agrs:
        data_frame (pandas.DataFrame): The ground data to filter through.
        country (Countries): String representation of the country that should
            be filtered for.
        column_name (VotedForColumnName): The name of the column that holds
            information about the voting pattern for a country.

    Returns:
        A JSON object, that specifies for a country which party has been voted
        for to which extend.

    Raises:
        AssertionError: An assertion is used to catch errors in development.
            This is turned off in production, as the error will be avoided
            earlier on in the code.
    """
    try:
        column_name = countries.VotedForColumnName.get_column_name(country)
    except KeyError:
        return {country.value: None}

    # Mark all excluded values as "no data" to make summation simpler
    data_frame[column_name.value] = data_frame[column_name.value].apply(
        lambda x: "no data" if x in {66, 77, 88, 99} else x
    )

    normalized = data_frame[column_name.value].value_counts(
        normalize=True,
    )

    current_party = parties.available_parties.get(country, None)
    assert current_party, f"Country not known: {country}"

    ret = {}
    for key in normalized.keys():
        new_key = current_party.get(key, "no data")
        ret[new_key] = round(float(normalized[key]), 4)

    return {country.value: ret}


def _calculate_trust_metric(data: pd.DataFrame, col_label: str) -> float:
    """Calculate a trust metric for a given data set.

    To calculate the the trust parameter the arithmetic average is used.

    Args:
        data (pandas.DataFrame): The dataframe that holds the data points.
        col_label (str): The name of the string.

    Returns:
        A floating point number indicating the average of the trust metric.
    """
    data_points: list[int] = list(data[col_label])

    excluded_values = [77, 88, 99]
    filtered = list(filter(lambda x: x not in excluded_values, data_points))
    return sum(filtered) / len(filtered)


def get_political_trust_by_country(
    data_frame: pd.DataFrame,
    country: countries.CountriesLongNames,
) -> dict[str, dict[str, float] | None]:
    """Get data on political trust for each country.

    Agrs:
        data_frame (pandas.DataFrame): The ground data to filter through.
        country (Countries): String representation of the country that should
            be filtered for.
        column_name (VotedForColumnName): The name of the column that holds
            information about the voting pattern for a country.

    Returns:
        A JSON object, that specifies for a country which party has been voted
        for to which extend.
    """
    short_country_name = countries.CountryShortNames.get_country_short_name(country)
    country_rows: pd.DataFrame = data_frame.loc[
        data_frame["cntry"] == short_country_name.value
    ]

    if len(country_rows) == 0:
        return {country.value: None}

    trust_in_parlament = _calculate_trust_metric(country_rows, "trstprl")
    trust_in_legal_system = _calculate_trust_metric(country_rows, "trstlgl")
    trust_in_party = _calculate_trust_metric(country_rows, "trstprt")
    trust_in_eu = _calculate_trust_metric(country_rows, "trstep")

    return {
        country.value: {
            "parlament": trust_in_parlament,
            "legal-system": trust_in_legal_system,
            "party": trust_in_party,
            "eu": trust_in_eu,
        }
    }
