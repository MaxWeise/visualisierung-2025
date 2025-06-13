import pathlib
import pandas as pd
import logging

EXPECTED_FILE_EXTENTION: str = ".csv"


logger = logging.getLogger("api.data_manager")


class DataManager:
    """Keep track of available datasets and acess them like a dictionary.

    Attributes:
        _data_sets (dict[str, pandas.DataFrame]): Datasets are represented as
            a DataFrame object and can be acessed by the name of their file
            as a key from the dictionary.
        current_key (str): The currently selected key.
        _current_data_set (pandas.DataFrame): The currently selected dataset.
    """

    def __init__(self, data_sets: list[pathlib.Path]) -> None:
        """Initialize a Manager object by parsing the paths to dataframes.

        Files containing data should follow the same naming scheme, in this
        case:
            ESS + <ess-round-number> + .csv
        eg.:    ESS11.csv, ESS10.csv, ESS2.csv, ...

        Keep capitalization consistent over the files. Please use unique names
        for the stem (the part before the .csv) of the files, as they are used
        as dictionary keys.

        Args
            data_sets (list[pathlib.Path]): A list of paths pointing to
                csv files that can be read to a datafile.
        """
        # Log statement because the procedure can take a while
        logging.info(f"Parsing data from files {data_sets}")
        self._data_sets = self._create_lookup(data_sets)

        # Use the first one as a default data set
        keys = list(self._data_sets.keys())
        self.current_key = keys[0]
        self._current_data_set = self._data_sets[self.current_key]

    @property
    def data_sets(self) -> dict[str, pd.DataFrame]:
        """The lookup table containing all dataframes."""
        return self._data_sets

    @property
    def current(self) -> str:
        """The currently selected key."""
        return self.current_key

    @current.setter
    def current(self, new_key: str) -> None:
        if new_key not in list(self._data_sets.keys()):
            error_message = f"Key not found in available datasets: {new_key}"
            logger.error(error_message)
            raise KeyError(error_message)

        self.current_key = new_key
        self._current_data_set = self._data_sets[new_key]

    @property
    def current_data_set(self) -> pd.DataFrame:
        """The currently selected data frame."""
        return self._current_data_set

    def _create_lookup(self, data_sets: list[pathlib.Path]) -> dict[str, pd.DataFrame]:
        """Create dataframes from the given file paths.

        The dataframes will be stored in a dict and be acessible by name.

        Args
            data_sets (list[pathlib.Path]): A list of paths pointing to
                csv files that can be read to a datafile.

        Returns
            A dict containing dataframes acessible through names.
        """
        ret = {}
        for p in data_sets:
            if not p.exists():
                logger.warning("The file %s does not exist.", p)
                continue

            if p.suffix != EXPECTED_FILE_EXTENTION:
                logger.warning("The file %s is not a .csv file.", p)
                continue

            try:
                ret[p.stem] = pd.read_csv(p)
            except Exception as e:
                logger.exception("Could not parse %s because of %s.", p, e)

        return ret

    def get_state(self) -> dict[str, str]:
        return {
            "current_key": f"{self.current_key}",
            "available_keys": f"{list(self._data_sets.keys())}",
        }
