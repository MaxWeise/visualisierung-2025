"""Provide components to read and access data in a unified manner.

Common usage:

    >>> csv_file = "./path/to/file.csv"     # can be str or Path
    >>> repo = repo_from_csv(csv_file)

    >>> print(repo.politics.head())     # prints the first 5 rows of the DataFrame

Created: 16.04.2025
@author: Max Weise
"""

import pathlib
import pandas as pd

from app.data_frame_filters import (
    get_human_values,
    get_media_and_social_trust,
    get_politics,
    get_subjective_well_being,
    get_experience_of_covid,
)


class Repository:
    """Provide the ESS Data grouped by theme acording to
        https://ess.sikt.no/en/datafile/242aaa39-3bbb-40f5-98bf-bfb1ce53d8ef

    Note: The sections do not get described further in this docstring. Please
    refer to the documentation or the official ESS Website.

    Attributes:
        complete_data_frame (pandas.DataFrame): The complete dataframe from
            the data source.
        media_and_social_trust (pandas.DataFrame)
        politics (pandas.DataFrame)
        subjective_wellbeing (pandas.DataFrame)
        human_values (pandas.DataFrame)
        experience_of_covid (pandas.DataFrame)
    """

    def __init__(self, complete_data_frame: pd.DataFrame) -> None:
        """Initialize the repository object.

        The separation into different dataframes happens here.

        Args:
            complete_data_frame (pandas.DataFrame): The Dataframe holding
                the complete data.
        """
        self._complete_data_frame = complete_data_frame
        self._media_and_social_trust: pd.DataFrame = get_media_and_social_trust(
            complete_data_frame
        )
        self._politics: pd.DataFrame = get_politics(complete_data_frame)
        self._subjective_wellbeing: pd.DataFrame = get_subjective_well_being(
            complete_data_frame
        )

        self._human_values: pd.DataFrame = get_human_values(complete_data_frame)
        self._experience_of_covid: pd.DataFrame = get_experience_of_covid(
            complete_data_frame
        )

    @property
    def media_and_social_trust(self) -> pd.DataFrame:
        return self._media_and_social_trust

    @property
    def politics(self) -> pd.DataFrame:
        return self._politics

    @property
    def subjective_wellbeing(self) -> pd.DataFrame:
        return self._subjective_wellbeing

    @property
    def human_values(self) -> pd.DataFrame:
        return self._human_values

    @property
    def experience_of_covid(self) -> pd.DataFrame:
        return self._experience_of_covid


def repo_from_csv(csv_file: str | pathlib.Path) -> Repository:
    """Construct a repository object from a csv file.

    Args:
        csv_file (str | pathlib.Path): The path to the csv file.

    Returns:
        A repository object that holds the data described in csv_file.
    """
    df = pd.read_csv(csv_file)
    repo = Repository(df)

    return repo
