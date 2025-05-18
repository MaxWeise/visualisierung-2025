"""Provide functions to handle data between persientence and api layer.

Created: 10.05.2025
@author: Max Weise
"""

import pathlib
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
    data_frame: pd.DataFrame, country: countries.Countries
) -> dict[str, dict[str, float]]:
    """Provide for each country the percentage of political orientation.

    Agrs:
        data_frame (pandas.DataFrame): The ground data to filter through.
        country (Countries): String representation of the country that should
            be filtered for.

    Returns:
        A JSON object, that specifies for a country which party has been voted
        for to which extend.
    """

    # Mark all excluded values as "no data"
    data_frame[countries.VotedForColumnName.AUSTRIA] = data_frame[
        countries.VotedForColumnName.AUSTRIA
    ].apply(lambda x: "no data" if x in {66, 77, 88, 99} else x)

    # Convert Numerical representation into string representation.
    # data_frame[countries.VotedForColumnName.AUSTRIA] = data_frame[
    #     countries.VotedForColumnName.AUSTRIA
    # ].apply(lambda x: parties.austria[x] if x in parties.austria.keys() else x)
    #
    normalized = data_frame[countries.VotedForColumnName.AUSTRIA].value_counts(
        normalize=True,
        # dropna=True,
    )

    print(normalized.keys())

    ret = {}
    for key in normalized.keys():
        new_key = parties.austria.get(key, "no data")
        ret[new_key] = round(float(normalized[key]), 4)

    print(f"{ret = }")

    return {countries.Countries.AUSTRIA.value: ret}
