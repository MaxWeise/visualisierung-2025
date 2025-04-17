"""Test suite for the data-repository class.

Created: 16.04.2025
@author: Max Weise
"""

# from pandas import pandas
import pathlib

from app.repository import repo_from_csv


def test_repo_initialization() -> None:
    """Test that the repo object gets correctly initalized."""
    test_file = pathlib.Path("./tests/test_assets/ESS11.csv")
    actual = repo_from_csv(test_file)

    assert actual
    assert actual._complete_data_frame is not None
    assert actual._media_and_social_trust is not None
    assert actual._politics is not None
    assert actual._subjective_wellbeing is not None
    assert actual._human_values is not None
    assert actual._experience_of_covid is not None


def test_idno_in_all_dataframes() -> None:
    """The first column of all sub-dataframes should be the id of the person."""
    test_file = pathlib.Path("./tests/test_assets/ESS11.csv")
    actual = repo_from_csv(test_file)

    col_name = "idno"

    assert col_name in actual.media_and_social_trust.columns
    assert col_name in actual.politics.columns
    assert col_name in actual.subjective_wellbeing.columns
    assert col_name in actual.human_values.columns
    assert col_name in actual.experience_of_covid.columns
