"""Test suite for the milddleware module of this application.

The module contains functions to transform the ESS data in such a way
that a consumer of the API can handle and visualize it.

Created: 16.05.2025
@author: Max Weise
"""

import pytest
from app import middleware
from app.parties.countries import Countries, VotedForColumnName
import pandas as pd


@pytest.fixture
def test_parties() -> pd.DataFrame:
    return pd.DataFrame(
        {
            "id": range(1, 37),
            "prtvtdat": [
                None,
                None,
                None,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                66,
                77,
                88,
                99,
                1,
                2,
                3,
                4,
                5,
                6,
                66,
                77,
                88,
                99,
                None,
                None,
                None,
            ],
        }
    )


@pytest.mark.skip(reason="Implemented later")
def test_get_party_information() -> None:
    """Test for the retrieval of party information."""
    ...


@pytest.mark.skip(reason="Implemented later")
def test_get_party_information_file_not_found() -> None:
    """Test for the retrieval of party information.

    Given is a path that points to a non existent file,
    When calling the function with this path,
    Then the function should raise a FileNotFound error
        and display an appropriate error message.
    """
    ...


def test_get_political_orientation_by_country(test_parties) -> None:
    """Test that the political orientation can be calculated per country."""

    actual = middleware.get_political_orientation_by_country(
        test_parties, Countries.AUSTRIA, VotedForColumnName.AUSTRIA
    )

    # Representation of the precentages for each party
    expected = {
        "SPÖ": 0.1,
        "ÖVP": 0.1,
        "FPÖ": 0.1,
        "JETZT": 0.1,
        "Grüne": 0.1,
        "KPÖ": 0.1,
        "NEOS": 0.0667,
        "Other": 0.0667,
        "no data": 0.2668,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == pytest.approx(expected, abs=1e-4)
