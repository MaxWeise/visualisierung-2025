"""Test suite for the milddleware module of this application.

The module contains functions to transform the ESS data in such a way
that a consumer of the API can handle and visualize it.

Created: 16.05.2025
@author: Max Weise
"""

import pytest
from app import middleware
from app.parties.countries import CountriesLongNames, VotedForColumnName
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


def test_get_political_orientation_by_country(test_parties) -> None:
    """Test that the political orientation can be calculated per country."""

    actual = middleware.get_political_orientation_by_country(
        test_parties, CountriesLongNames.AUSTRIA, VotedForColumnName.AUSTRIA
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


@pytest.mark.skip(reason="Implemented later")
def test_get_plitical_trust_by_country() -> None:
    """Test that the data for political trust gets returned correctly."""

    # expected = {}
    # actual_austria = actual.get("austria", None)
    # assert actual_austria
    # assert actual_austria == pytest.approx(expected, abs=1e-4)
