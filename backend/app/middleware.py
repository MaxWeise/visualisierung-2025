"""Provide functions to handle data between persientence and api layer.

Created: 10.05.2025
@author: Max Weise
"""

import pandas as pd
from pandas.core.frame import functools
import logging


from app import custom_exceptions, data_model
from app.parties import countries, parties, political_orientation


logger = logging.getLogger("api.middleware")


def _filter_data(
    country_rows: pd.DataFrame, filter_object: data_model.Filter
) -> pd.DataFrame:
    """Filter the given data based on the config of a filter object.

    Returns:
        A filtered DataFrame according to the filter config.
    """
    for filter in filter_object.get_appliable_filters():
        country_rows = country_rows[
            country_rows[filter[1]].isin(filter[0].get_numerical_filter())
        ]  # type: ignore

    return country_rows


def get_political_ideology_by_country(
    voted_countries: dict[str, dict[str, float]],
    country: countries.CountriesLongNames,
) -> dict[str, dict[str, float]] | None:
    """
    Aggregates vote percentages by political ideology for a given country.

    For each party in the provided election results, this function maps its vote
    percentage to a corresponding political orientation (left, center-left, center,
    center-right, right, or no data) based on a predefined lookup table. The result
    is a dictionary showing the total percentage of votes aligned with each ideology
    for the specified country.

    Args:
        voted_countries (dict[str, dict[str, float]]):
            A dictionary mapping country names to party vote distributions. Each inner
            dictionary maps party names to their corresponding vote percentages.
        country (countries.CountriesLongNames):
            The country for which the ideology breakdown should be computed.

    Returns:
        dict[str, dict[str, float]]:
            A dictionary with the country name as the key, and a nested dictionary
            mapping political orientations to their total vote percentages, rounded
            to two decimal places.

    Raises:
        KeyError: If there is no ideology mapping available for the specified country.

    Notes:
        - Only countries with non-null vote data are expected as input.
        - Parties with missing or unmapped ideology data are grouped under "no data".
    """
    election_data = voted_countries[country]

    # Reverse the lut
    index_to_name_lut: dict[int, str] | None = parties.available_parties.get(country)
    if not index_to_name_lut:
        logger.warning(f"No value for {country}.")
        return

    name_to_index_lut = {v: k for k, v in index_to_name_lut.items()}

    party_ideology_lookup_table = political_orientation.available_parties.get(country)
    if not party_ideology_lookup_table:
        raise KeyError(f"No value for {country}.")

    ret: dict[str, float] = {
        "left": 0,
        "center-left": 0,
        "center": 0,
        "center-right": 0,
        "right": 0,
        "no data": 0,
    }
    for party, value in election_data.items():
        # Get the index for a given party name
        party_index = name_to_index_lut.get(party)
        if not party_index:
            orientation = "no data"
        else:
            orientation = party_ideology_lookup_table.get(party_index)

            if not orientation:
                logger.warning(
                    "Got orientation = %s for patry_index = %s",
                    orientation,
                    party_index,
                )
                continue

        new_value = ret.get(orientation, 0) + value
        ret[orientation] = new_value

    ret = {k: round(v, 2) for k, v in ret.items()}

    return {country.value: ret}


def get_political_orientation_by_country(
    data_frame: pd.DataFrame,
    country: countries.CountriesLongNames,
    filter_object: data_model.Filter | None = None,
) -> dict[str, dict[str, float] | None]:
    """Provide for each country the percentage of political orientation.

    Agrs:
        data_frame (pandas.DataFrame): The ground data to filter through.
        country (Countries): String representation of the country that should
            be filtered for.
        column_name (VotedForColumnName): The name of the column that holds
            information about the voting pattern for a country.
        filter_object (data_model.Filter | Optional): An object that represents the
            filter configuration. Defaults to None.

    Returns:
        A JSON object, that specifies for a country which party has been voted
        for to which extend.

    Raises:
        AssertionError: An assertion is used to catch errors in development.
            This is turned off in production, as the error will be avoided
            earlier on in the code.
    """
    logger.info("Calling wiht %s", country)
    try:
        column_name = countries.VotedForColumnName.get_column_name(country)
    except KeyError:
        logger.warning("No country with election data: %s", country)
        return {country.value: None}

    if filter_object:
        data_frame = _filter_data(data_frame, filter_object)

    # Mark all excluded values as "no data" to make summation simpler
    data_frame[column_name.value] = data_frame[column_name.value].apply(
        lambda x: "no data" if x in {66, 77, 88, 99} else x
    )

    normalized = data_frame[column_name.value].value_counts(
        normalize=True,
    )

    current_party = parties.available_parties.get(country, None)

    ret = {}
    for key in normalized.keys():
        new_key = current_party.get(key, "no data")  # type: ignore
        ret[new_key] = round(float(normalized[key]), 2)

    return {country.value: ret}


def _calculate_trust_metric(data: pd.DataFrame, col_label: str) -> float:
    """Calculate a trust metric for a given data set.

    To calculate the the trust parameter the arithmetic average is used.

    Args:
        data (pandas.DataFrame): The dataframe that holds the data points.
        col_label (str): The name of the string.

    Returns:
        A floating point number indicating the average of the trust metric.
    """
    data_points: list[int] = list(data[col_label])

    excluded_values = [77, 88, 99]
    filtered = list(filter(lambda x: x not in excluded_values, data_points))
    return round(sum(filtered) / len(filtered), 2)


def get_political_trust_by_country(
    data_frame: pd.DataFrame,
    country: countries.CountriesLongNames,
    filter_object: data_model.Filter | None = None,
) -> dict[str, dict[str, float] | None]:
    """Get data on political trust for each country.

    Agrs:
        data_frame (pandas.DataFrame): The ground data to filter through.
        country (Countries): String representation of the country that should
            be filtered for.
        filter_object (data_model.Filter | Optional): An object that represents the
            filter configuration. Defaults to None.

    Returns:
        A JSON object that shows how much a country trusts in political
        institutions.
    """
    logger.info("Calling wiht %s", country)
    short_country_name = countries.CountryShortNames.get_country_short_name(country)
    country_rows: pd.DataFrame = data_frame.loc[
        data_frame["cntry"] == short_country_name.value
    ]

    if filter_object:
        country_rows = _filter_data(country_rows, filter_object)

    if len(country_rows) == 0:
        logger.warning(
            "No data available for country %s/%s", country, short_country_name
        )
        return {country.value: None}

    trust_in_parlament = _calculate_trust_metric(country_rows, "trstprl")
    trust_in_legal_system = _calculate_trust_metric(country_rows, "trstlgl")
    trust_in_party = _calculate_trust_metric(country_rows, "trstprt")
    trust_in_eu = _calculate_trust_metric(country_rows, "trstep")
    trust_in_united_nations = _calculate_trust_metric(country_rows, "trstun")

    return {
        country.value: {
            "trust-in-parlament": trust_in_parlament,
            "trust-in-legal-system": trust_in_legal_system,
            "trust-in-party": trust_in_party,
            "trust-in-eu": trust_in_eu,
            "trust-in-un": trust_in_united_nations,
        }
    }


def _min_max_scaler(x: int, x_min: int, x_max: int) -> float:
    """Scale a value to a value between 0 and 1.

    Args:
        x (int): The value to scale.
        x_min (int): The lower bound of the scale.
        x_max (int): The upper bound of the scale.

    Returns:
        A scaled value between 0 and 1.
    """

    # Add a realy small value to avoid zero division error
    return (x - x_min) / (x_max - x_min + 10**-100)


def _calculate_happiness_metrics(
    data: pd.DataFrame, col_label: str, excluded_values: list[int]
) -> float:
    """Calculate a happiness metric for a given data set.

    The scales for each metric in the dataset differ. To make the metrics
    comparable, each metric is normalised using the min-max-scaling:
    https://en.wikipedia.org/wiki/Feature_scaling#Rescaling_(min-max_normalization)
    This scales scales the values to a range between [0,1].
    To compute the average, the arithmetic average is used.

    Args:
        data (pandas.DataFrame): The dataframe that holds the data points.
        col_label (str): The name of the string.
        excluded_values (list[int]): The values that indicate "no data" the
            dataset. Each metric defines it's own excluded values.

    Returns:
        A floating point number indicating the average of the happiness metric.
    """
    data_points: list[int] = list(data[col_label])
    filtered = list(filter(lambda x: x not in excluded_values, data_points))
    scaler = functools.partial(
        _min_max_scaler, x_min=min(filtered), x_max=max(filtered)
    )

    scaled: map[float] = map(scaler, filtered)
    s: float = sum(scaled)

    return round(s / len(filtered), 2)


def get_happiness_by_country(
    data_frame: pd.DataFrame,
    country: countries.CountriesLongNames,
    filter_object: data_model.Filter | None = None,
) -> dict[str, dict[str, float] | None]:
    """Get data on subjective happiness for each country.

    Agrs:
        data_frame (pandas.DataFrame): The ground data to filter through.
        country (Countries): String representation of the country that should
            be filtered for.

    Returns:
        A JSON object with the columns "general-happiness", "subjective-health",
        "social-meetings", "social-activities", "feeling-safe-alone-in-dark".
    """
    logger.info("Calling wiht %s", country)
    short_country_name = countries.CountryShortNames.get_country_short_name(country)
    country_rows: pd.DataFrame = data_frame.loc[
        data_frame["cntry"] == short_country_name.value
    ]

    if filter_object:
        country_rows = _filter_data(country_rows, filter_object)

    if len(country_rows) == 0:
        logger.warning(
            "No data available for country %s/%s", country, short_country_name
        )
        return {country.value: None}

    general_happiness = _calculate_happiness_metrics(
        country_rows, "happy", [77, 88, 99]
    )
    # 0 is bad, 1 is good
    subjective_health = round(
        1 - _calculate_happiness_metrics(country_rows, "health", [7, 8, 9]), 2
    )
    social_meetings = _calculate_happiness_metrics(
        country_rows, "sclmeet", [77, 88, 99]
    )
    social_activities = _calculate_happiness_metrics(country_rows, "sclact", [7, 8, 9])
    # 0 is bad, 1 is good
    safe_alone_in_dark = round(
        1 - _calculate_happiness_metrics(country_rows, "aesfdrk", [7, 8, 9]), 2
    )
    return {
        country.value: {
            "general-happiness": general_happiness,
            "subjective-health": subjective_health,
            "social-meetings": social_meetings,
            "social-activities": social_activities,
            "feeling-safe-alone-in-dark": safe_alone_in_dark,
        }
    }


def _calculate_corona_metrics(
    data: pd.DataFrame,
    col_label: str,
    search_value: int,
    excluded_values: list[int],
) -> float:
    """Calculate metrics for experiences during COVID.

    The metrics are binary. Metrics are calculated as "what part of the
    population experienced this".

    Args:
        data (pandas.DataFrame): The dataframe that holds the data points.
        col_label (str): The name of the column in the dataframe to analyze.
        search_value (int): The value that represents the metric being searched for.
        excluded_values (list[int]): The values that indicate "no data" in the
            dataset. Each metric defines its own excluded values.

    Returns:
        The proportion (rounded to two decimal places) of entries in the
        column that match the `search_value`, relative to the total number of
        entries (including excluded ones).
    """
    data_points: list[int] = list(data[col_label])
    filtered_excluded = filter(lambda x: x not in excluded_values, data_points)
    filtered_values = filter(lambda x: x == search_value, filtered_excluded)

    # filtered list only holds occurences of search_values
    # so we can simply take the length of the list to calculate the metrics
    return round(len(list(filtered_values)) / len(data_points), 2)


def get_corona_virus_experience_by_country(
    data_frame: pd.DataFrame,
    country: countries.CountriesLongNames,
    filter_object: data_model.Filter | None = None,
) -> dict[str, dict[str, float] | None]:
    """Extracts COVID-19 related experience metrics for a specific country from the ESS dataset.

    Computes multiple binary metrics reflecting individuals' experiences with
    COVID-19, such as infection history, symptom persistence, and vaccination
    status. Filters the dataset for the specified country and applies these
    calculations to generate a summary.

    Args:
        data_frame (pandas.DataFrame) The ground data to filter through.
        country (Countries): String representation of the country that should
            be filtered for.
        filter_object (Filter | None): Optional object for applying additional
            filters to the data.

    Returns:
        dict[str, dict[str, float] | None]: A dictionary keyed by the country's
        long name, containing another dictionary with named metrics and their
        corresponding proportions. Returns None if no data is available for
        the specified country.

    Raises:
        DatasetMissingQuestionsError: The necessary questions are not present
            in the ESS dataset.
    """
    expected_column_names = {"respc19a", "respc19a", "symtc19", "symtnc19", "vacc19"}

    for name in expected_column_names:
        if name not in data_frame.columns:
            raise custom_exceptions.DatasetMissingQuestionsError(
                "The dataset does not hold data from covid experiences."
            )

    logger.info("Calling wiht %s", country)
    short_country_name = countries.CountryShortNames.get_country_short_name(country)
    country_rows: pd.DataFrame = data_frame.loc[
        data_frame["cntry"] == short_country_name.value
    ]

    if filter_object:
        country_rows = _filter_data(country_rows, filter_object)

    if len(country_rows) == 0:
        logger.warning(
            "No data available for country %s/%s", country, short_country_name
        )
        return {country.value: None}

    had_corona_virus = _calculate_corona_metrics(country_rows, "respc19a", 1, [7, 8, 9])
    not_had_corona_virus = _calculate_corona_metrics(
        country_rows, "respc19a", 2, [7, 8, 9]
    )
    symptoms_lastet_three_months = _calculate_corona_metrics(
        country_rows, "symtc19", 1, [6, 7, 8, 9]
    )
    still_has_symptoms = _calculate_corona_metrics(
        country_rows, "symtnc19", 1, [6, 7, 8, 9]
    )
    received_corona_shot = _calculate_corona_metrics(
        country_rows, "vacc19", 1, [6, 7, 8, 9]
    )

    return {
        country.value: {
            "had-corona-virus": had_corona_virus,
            "not-had-corona-virus": not_had_corona_virus,
            "symptoms-lastet-three-months": symptoms_lastet_three_months,
            "still-has-symptoms": still_has_symptoms,
            "received-corona-shot": received_corona_shot,
        }
    }
