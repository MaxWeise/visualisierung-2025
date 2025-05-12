"""Provide functions to handle data between persientence and api layer.

Created: 10.05.2025
@author: Max Weise
"""

import pathlib
import pandas as pd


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


def get_political_orientation_by_country(data_frame: pd.DataFrame) -> pd.DataFrame:
    """Provide for each country the percentage of political orientation.

    Agrs:
        data_frame (pandas.DataFrame): The ground data to filter through.

    Returns:
        For each country, a percentage of how many parties are left, center-left, right, etc.
    """
    ...
