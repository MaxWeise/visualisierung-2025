"""Test suite for the milddleware module of this application.

The module contains functions to transform the ESS data in such a way
that a consumer of the API can handle and visualize it.

Created: 16.05.2025
@author: Max Weise
"""

import pytest
from app import middleware
from app.middleware import Countries
import pandas as pd


@pytest.fixture
def test_parties() -> pd.DataFrame:
    return pd.DataFrame(
        {
            "id": range(1, 31),
            "voted_party": [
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
                66,
                77,
                88,
                99,
                5,
                6,
            ],
        }
    )

    # Percentatges
    # 1     10.00%
    # 2     10.00%
    # 3     10.00%
    # 4     10.00%
    # 5     10.00%
    # 6     10.00%
    # 7      6.67%
    # 8      6.67%
    # 66     6.67%
    # 77     6.67%
    # 88     6.67%
    # 99     6.67%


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
        test_parties, Countries.AUSTRIA
    )

    # Representation of the precentages for each party
    expected = {
        "Austria": {
            "SPÖ": 0.1,
            "ÖVP": 0.1,
            "FPÖ": 0.1,
            "JETZT": 0.1,
            "Grüne": 0.1,
            "KPÖ": 0.1,
            "NEOS": 0.0667,
            "Other": 0.0667,
            "No data": 26.68,
        }
    }

    assert actual == expected
