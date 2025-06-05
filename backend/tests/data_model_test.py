"""Testsuite to test behaviour of data models.

Created: 29.05.2025
@author: Max Weise
"""

from app.data_model import GenderFilter, AgeFilter


def test_gender_filter_numerical_representation() -> None:
    under_test_one = GenderFilter(male=True, female=True, diverse=True)
    under_test_two = GenderFilter(male=False, female=True, diverse=True)
    under_test_three = GenderFilter(male=False, female=True, diverse=False)

    assert sorted(under_test_one.get_numerical_filter()) == [1, 2, 3]
    assert sorted(under_test_two.get_numerical_filter()) == [2, 3]
    assert sorted(under_test_three.get_numerical_filter()) == [2]


def test_age_filter_numerical_representation() -> None:
    under_test = AgeFilter()

    assert sorted(under_test.get_numerical_filter()) == [x for x in range(18, 101)]
