import pytest
import pandas as pd

from app.data_model import (
    AgeFilter,
    EducationFilter,
    Filter,
    GenderFilter,
    IncomeFilter,
    ProfessionFilter,
)


@pytest.fixture
def test_parties_ideologies() -> pd.DataFrame:
    return pd.read_csv(
        "./tests/test_assets/party_testdata_ideologies.csv", skipinitialspace=True
    )


@pytest.fixture
def test_parties() -> pd.DataFrame:
    return pd.read_csv("./tests/test_assets/party_testdata.csv", skipinitialspace=True)


@pytest.fixture
def test_data_political_trust() -> pd.DataFrame:
    """Includes a subset of the ess11 data to be used as test sample."""
    return pd.read_csv(
        "./tests/test_assets/political_trust_testdata.csv", skipinitialspace=True
    )


@pytest.fixture
def happiness_test_data() -> pd.DataFrame:
    """A dataframe containing happiness data."""
    return pd.read_csv(
        "./tests/test_assets/happyness_testdata.csv", skipinitialspace=True
    )


@pytest.fixture
def corona_test_data() -> pd.DataFrame:
    """A dataframe containing happiness data."""
    return pd.read_csv("./tests/test_assets/covid_testdata.csv", skipinitialspace=True)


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


@pytest.fixture()
def ess_11_dataset() -> pd.DataFrame:
    """The complete ess11 dataset."""
    return pd.read_csv("./data/ESS11.csv", skipinitialspace=True)
