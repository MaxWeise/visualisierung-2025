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
) -> dict[str, dict[str, float]]:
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
    column_name = countries.VotedForColumnName.get_column_name(country)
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


def get_political_trust_by_country(
    data_frame: pd.DataFrame,
    country: countries.CountriesLongNames,
    column_name: countries.VotedForColumnName,
) -> dict[str, dict[str, float]]:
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
