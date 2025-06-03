"""Test suite for the milddleware module of this application.

The module contains functions to transform the ESS data in such a way
that a consumer of the API can handle and visualize it.

Created: 16.05.2025
@author: Max Weise
"""

import pytest
from app import middleware
from app.data_model import (
    AgeFilter,
    EducationFilter,
    Filter,
    GenderFilter,
    IncomeFilter,
    ProfessionFilter,
)
from app.parties.countries import CountriesLongNames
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
        test_parties, CountriesLongNames.AUSTRIA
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


def test_get_political_orientation_by_country_country_not_present(test_parties) -> None:
    """Test for the get_political_orientation_by_country function.

    Given a country name that is not present in the data set,
    When calling the function with that name,
    Then the JSON object should hold a None value for the country.
    """

    actual = middleware.get_political_orientation_by_country(
        test_parties,
        CountriesLongNames.ALBANIA,
    )

    expected = {"albania": None}

    assert actual == expected


@pytest.fixture
def test_data_political_trust() -> pd.DataFrame:
    """Includes a subset of the ess11 data to be used as test sample."""
    return pd.read_csv(
        "./tests/test_assets/political_trust_testdata.csv", skipinitialspace=True
    )


def test_get_plitical_trust_by_country(test_data_political_trust) -> None:
    """Test that the data for political trust gets returned correctly."""

    actual = middleware.get_political_trust_by_country(
        test_data_political_trust,
        CountriesLongNames.AUSTRIA,
    )
    expected = {
        "parlament": 4.5,
        "legal-system": 4.5,
        "party": 4.5,
        "eu": 4.5,
    }
    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


def test_get_plitical_trust_by_country_country_not_availabel(
    test_data_political_trust,
) -> None:
    """Test for the get_political_trust function.

    Given the name of a country that is not listed in the dataset,
    When calling the function with that name,
    Then the JSON object should hold a None value for the country.
    """

    actual = middleware.get_political_trust_by_country(
        test_data_political_trust,
        CountriesLongNames.ALBANIA,
    )

    expected = {"albania": None}

    assert actual == expected


@pytest.fixture
def test_filter_object() -> Filter:
    """A filter object that holds other filters."""
    selected_object = "Test-Filter"
    gender_filter = GenderFilter(male=True, female=True, diverse=True)
    age_filter = AgeFilter(
        age18_24=True,
        age25_34=True,
        age35_44=True,
        age45_54=True,
        age55_64=True,
        age65_74=True,
        age75_84=True,
        age85=True,
    )
    education_filter = EducationFilter(
        none=True, primary=True, secondary=True, university=True
    )
    profession_filter = ProfessionFilter(employed=True, unemployed=True, retired=True)
    income_filter = IncomeFilter(low=True, medium=True, high=True)

    return Filter(
        selected_object=selected_object,
        gender=gender_filter,
        age=age_filter,
        education=education_filter,
        profession=profession_filter,
        income=income_filter,
    )


def test_get_plitical_trust_by_country_with_gender_filter(
    test_data_political_trust, test_filter_object
) -> None:
    """Test for the get_political_trust function."""

    # Overwrite the filter attributes with the config for the test
    gf = GenderFilter(male=False, female=True, diverse=True)
    filter: Filter = test_filter_object
    filter.gender = gf

    actual = middleware.get_political_trust_by_country(
        test_data_political_trust,
        CountriesLongNames.AUSTRIA,
        filter_object=filter,
    )

    expected = {
        "parlament": 4.3,
        "legal-system": 4.3,
        "party": 4.3,
        "eu": 4.3,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


def test_get_plitical_trust_by_country_with_age_filter(
    test_data_political_trust, test_filter_object
) -> None:
    """Test for the get_political_trust function."""

    af = AgeFilter(
        age18_24=True,
        age25_34=False,
        age35_44=False,
        age45_54=False,
        age55_64=False,
        age65_74=False,
        age75_84=False,
        age85=False,
    )
    filter = test_filter_object
    filter.age = af

    actual = middleware.get_political_trust_by_country(
        test_data_political_trust,
        CountriesLongNames.AUSTRIA,
        filter,
    )

    expected = {
        "parlament": 2.8,
        "legal-system": 2.8,
        "party": 2.8,
        "eu": 2.8,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


@pytest.mark.skip(reason="Filtermechanismus noch nicht implementiert.")
def test_get_plitical_trust_by_country_with_education_filter(
    test_data_political_trust, test_filter_object
) -> None:
    """Test for the get_political_trust function."""
    ...


@pytest.mark.skip(reason="Filtermechanismus noch nicht implementiert.")
def test_get_plitical_trust_by_country_with_income_filter(
    test_data_political_trust, test_filter_object
) -> None:
    """Test for the get_political_trust function."""
    ...


def test_get_plitical_trust_by_country_with_profession_filter(
    test_data_political_trust, test_filter_object
) -> None:
    """Test for the get_political_trust function."""
    pf = ProfessionFilter(employed=False, unemployed=True, retired=True)
    filter = test_filter_object
    filter.profession = pf
    actual = middleware.get_political_trust_by_country(
        test_data_political_trust,
        CountriesLongNames.AUSTRIA,
        filter,
    )

    expected = {
        "parlament": 4.33,
        "legal-system": 4.33,
        "party": 4.33,
        "eu": 4.33,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


@pytest.fixture
def happiness_test_data() -> pd.DataFrame:
    """A dataframe containing happiness data."""
    return pd.read_csv(
        "./tests/test_assets/happyness_testdata.csv", skipinitialspace=True
    )


def test_get_happiness_data_by_country(happiness_test_data) -> None:
    """Test for the get_happiness_by_country data."""

    actual = middleware.get_happiness_by_country(
        happiness_test_data,
        CountriesLongNames.AUSTRIA,
    )

    expected = {
        "general-happiness": 0.5,
        "subjective-health": 0.5,
        "social-meetings": 0.4,
        "social-activities": 0.5,
        "feeling-safe-alone-in-dark": 0.43,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


def test_get_happiness_by_country_country_not_availabel(
    happiness_test_data,
) -> None:
    """Test for the get_happyness_by_country function.

    Given the name of a country that is not listed in the dataset,
    When calling the function with that name,
    Then the JSON object should hold a None value for the country.
    """

    actual = middleware.get_happiness_by_country(
        happiness_test_data,
        CountriesLongNames.ALBANIA,
    )

    expected = {"albania": None}

    assert actual == expected


def test_get_happiness_by_country_age_filter(
    happiness_test_data, test_filter_object
) -> None:
    af = AgeFilter(
        age18_24=True,
        age25_34=False,
        age35_44=False,
        age45_54=False,
        age55_64=False,
        age65_74=False,
        age75_84=False,
        age85=False,
    )
    filter = test_filter_object
    filter.age = af

    actual = middleware.get_happiness_by_country(
        happiness_test_data,
        CountriesLongNames.AUSTRIA,
        filter,
    )

    expected = {
        "general-happiness": 0.50,
        "subjective-health": 0.39,
        "social-meetings": 0.50,
        "social-activities": 0.39,
        "feeling-safe-alone-in-dark": 0.43,
    }
    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected
