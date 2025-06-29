"""Test suite for the milddleware module of this application.

The module contains functions to transform the ESS data in such a way
that a consumer of the API can handle and visualize it.

Created: 16.05.2025
@author: Max Weise
"""

import pytest
from app import middleware
from app.parties.countries import CountriesLongNames
from app import custom_exceptions

from tests.fixtures import (
    test_filter_object,
    test_parties,
    test_data_political_trust,
    happiness_test_data,
    corona_test_data,
    test_parties_ideologies,
    ess_11_dataset,
)

from app.data_model import AgeFilter, Filter, GenderFilter, ProfessionFilter


def test_get_party_information(test_parties_ideologies) -> None:
    """Test for the retrieval of party information."""
    test_input = test_parties_ideologies

    actual = middleware.get_political_ideology_by_country(
        test_input, CountriesLongNames.AUSTRIA
    )

    expected = {
        "left": 0,
        "center-left": 0.5,
        "center": 0,
        "center-right": 0.23,
        "right": 0.27,
        "N": 26,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected
    s = sum([v for k, v in actual_austria.items() if k != "N"])
    assert s == 1  # assert that all values are included


def test_get_party_information_with_age_filter(
    test_parties_ideologies, test_filter_object
) -> None:
    """Test for the retrieval of party information."""
    test_input = test_parties_ideologies
    # Configure the filter object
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

    actual = middleware.get_political_ideology_by_country(
        test_input, CountriesLongNames.AUSTRIA, filter
    )

    expected = {
        "left": 0,
        "center-left": 1.0,
        "center": 0,
        "center-right": 0,
        "right": 0,
        "N": 7,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected
    s = sum([v for k, v in actual_austria.items() if k != "N"])
    assert s == 1  # assert that all values are included


def test_get_political_orientation_by_country(test_parties) -> None:
    """Test that the political orientation can be calculated per country."""

    actual = middleware.get_political_orientation_by_country(
        test_parties, CountriesLongNames.AUSTRIA
    )

    # Representation of the precentages for each party
    expected = {
        "SPÖ": 0.10,
        "ÖVP": 0.10,
        "FPÖ": 0.10,
        "JETZT": 0.10,
        "Grüne": 0.10,
        "KPÖ": 0.10,
        "NEOS": 0.07,
        "Other": 0.07,
        "no data": 0.27,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


def test_get_political_orientation_by_country_with_age_filter(
    test_parties, test_filter_object
) -> None:
    # Configure the filter object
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

    actual = middleware.get_political_orientation_by_country(
        test_parties, CountriesLongNames.AUSTRIA, test_filter_object
    )

    # Representation of the precentages for each party
    expected = {
        "SPÖ": 0.25,
        "ÖVP": 0.25,
        "FPÖ": 0.25,
        "JETZT": 0.25,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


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


def test_get_plitical_trust_by_country(test_data_political_trust) -> None:
    """Test that the data for political trust gets returned correctly."""

    actual = middleware.get_political_trust_by_country(
        test_data_political_trust,
        CountriesLongNames.AUSTRIA,
    )
    expected = {
        "trust-in-parlament": 4.5,
        "trust-in-legal-system": 4.5,
        "trust-in-party": 4.5,
        "trust-in-eu": 4.5,
        "trust-in-un": 4.5,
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
        "trust-in-parlament": 4.3,
        "trust-in-legal-system": 4.3,
        "trust-in-party": 4.3,
        "trust-in-eu": 4.3,
        "trust-in-un": 4.3,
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
        "trust-in-parlament": 2.8,
        "trust-in-legal-system": 2.8,
        "trust-in-party": 2.8,
        "trust-in-eu": 2.8,
        "trust-in-un": 2.8,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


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
        "trust-in-parlament": 4.33,
        "trust-in-legal-system": 4.33,
        "trust-in-party": 4.33,
        "trust-in-eu": 4.33,
        "trust-in-un": 4.33,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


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
        "feeling-safe-alone-in-dark": 0.57,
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
        "subjective-health": 0.61,
        "social-meetings": 0.50,
        "social-activities": 0.39,
        "feeling-safe-alone-in-dark": 0.57,
    }
    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


def test_get_happiness_by_country_zero_division_error(
    ess_11_dataset, test_filter_object
):
    """
    Given the default ess11 dataset,
    When setting the gender filter to only include diverse,
    Then a zero division error should occur in the _min_max_scaler and it
        should be handled to not crash the api.
    """
    gf = GenderFilter(male=False, female=False, diverse=True)
    filter = test_filter_object
    filter.gender = gf

    actual = middleware.get_happiness_by_country(
        ess_11_dataset, CountriesLongNames.BELGIUM, filter
    )

    assert actual


def test_get_corona_virus_experience_by_country(corona_test_data) -> None:
    actual = middleware.get_corona_virus_experience_by_country(
        corona_test_data,
        CountriesLongNames.AUSTRIA,
    )

    expected = {
        "had-corona-virus": 0.12,
        "not-had-corona-virus": 0.25,
        "symptoms-lastet-three-months": 0.12,
        "still-has-symptoms": 0.12,
        "received-corona-shot": 0.25,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


def test_get_corona_virus_experience_by_country_country_not_availabel(
    corona_test_data,
) -> None:
    """
    Given the name of a country that is not listed in the dataset,
    When calling the function with that name,
    Then the JSON object should hold a None value for the country.
    """

    actual = middleware.get_corona_virus_experience_by_country(
        corona_test_data,
        CountriesLongNames.ALBANIA,
    )

    expected = {"albania": None}

    assert actual == expected


def test_get_corona_virus_experience_by_country_with_age_filter(
    corona_test_data, test_filter_object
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

    actual = middleware.get_corona_virus_experience_by_country(
        corona_test_data, CountriesLongNames.AUSTRIA, filter
    )

    expected = {
        "had-corona-virus": 0.2,
        "not-had-corona-virus": 0.2,
        "symptoms-lastet-three-months": 0.2,
        "still-has-symptoms": 0.2,
        "received-corona-shot": 0.4,
    }

    actual_austria = actual.get("austria", None)
    assert actual_austria
    assert actual_austria == expected


def test_get_corona_virus_experience_by_country_wrong_dataset_version(
    happiness_test_data,  # intentionaly wrong datafile to simulate wrong input.
) -> None:
    """
    Given an ess datafile that does not contain questions to the
        corona experience,
    When calling the method on this datafile,
    Then a DatasetMissingQuestionsError with an appropriate message
        should be raised.
    """
    with pytest.raises(custom_exceptions.DatasetMissingQuestionsError):
        _ = middleware.get_corona_virus_experience_by_country(
            happiness_test_data,
            CountriesLongNames.AUSTRIA,
        )
