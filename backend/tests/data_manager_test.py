import pathlib

from app.data_manager import DataManager


def test_data_manager_initialization(tmp_path) -> None:
    test_files = [
        pathlib.Path("./tests/test_assets/covid_testdata.csv"),
        pathlib.Path("./tests/test_assets/happyness_testdata.csv"),
        pathlib.Path("./tests/test_assets/political_trust_testdata.csv"),
        pathlib.Path(tmp_path / "wrong_type.txt"),
        pathlib.Path("./tests/test_assets/path_does_not_exist.csv"),
    ]

    under_test = DataManager(test_files)

    assert len(under_test.data_sets) == 3
    assert (
        list(under_test._data_sets.keys()).sort()
        == [
            "covid_testdata",
            "happyness_testdata",
            "political_trust_testdata",
        ].sort()
    )

    for ds in under_test.data_sets:
        assert ds
