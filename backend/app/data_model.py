"""Define data objects.

Created: 29.05.2025
@author: Max Weise
"""

from pandas.core.frame import itertools
import pydantic
import typing


class FilterObject(typing.Protocol):
    """Get filters according to the ess values."""

    def get_numerical_filter(self) -> list[int]:
        """Get the filter configuration as numerical representation.

        Returns:
            A list containing the numerical labels for each criteria.
        """
        raise NotImplementedError(
            f"The method is not implemented for type: {type(self)}"
        )

    def apply_filter(self) -> bool:
        """Determine if a filter needs to be applied.

        Filters are defined by a Boolean value. If a filter has all it's values
        set to true, then we dont need to filter the data, as returning all
        data is the default behaviour. To avoid unnecessary filtering of the
        dataset, this method can be used in a conditional check to determine
        if a filter is needed or not.

        Returns:
            True if the any of the objects attributes are set to False.
            False if all attributes are set to True (Then we don't need to
            apply the filte).
        """
        raise NotImplementedError(
            f"The method is not implemented for type: {type(self)}"
        )


class GenderFilter(pydantic.BaseModel):
    """Define the structure to filter by gender.

    Attributes:
        male (bool): Filter for data labeled with 'male'.
        female (bool): Filter for data labeled with 'female'.
        diverse (bool): Filter for data labeled with 'diverse'/ non-binary.
    """

    male: bool
    female: bool
    diverse: bool

    def get_numerical_filter(self) -> list[int]:
        ret = []

        if self.male:
            ret.append(1)

        if self.female:
            ret.append(2)

        if self.diverse:
            ret.append(3)

        return ret

    def apply_filter(self) -> bool:
        return not all((self.male, self.female, self.diverse))


class AgeFilter(pydantic.BaseModel):
    """Define the filter values for age groups.

    Attributes:
        age18_24 (bool)
        age25_34 (bool)
        age35_44 (bool)
        age45_54 (bool)
        age55_64 (bool)
        age65_74 (bool)
        age75_84 (bool)
        age85 (bool)
    """

    age18_24: bool = True
    age25_34: bool = True
    age35_44: bool = True
    age45_54: bool = True
    age55_64: bool = True
    age65_74: bool = True
    age75_84: bool = True
    age85: bool = True

    def get_numerical_filter(self) -> list[int]:
        ret = []

        if self.age18_24:
            ret.append([x for x in range(18, 25)])

        if self.age25_34:
            ret.append([x for x in range(25, 35)])

        if self.age35_44:
            ret.append([x for x in range(35, 45)])

        if self.age45_54:
            ret.append([x for x in range(45, 55)])

        if self.age55_64:
            ret.append([x for x in range(55, 65)])

        if self.age65_74:
            ret.append([x for x in range(65, 75)])

        if self.age75_84:
            ret.append([x for x in range(75, 85)])

        if self.age85:
            ret.append([x for x in range(85, 101)])

        return list(itertools.chain.from_iterable(ret))

    def apply_filter(self) -> bool:
        return not all(
            (
                self.age18_24,
                self.age25_34,
                self.age35_44,
                self.age45_54,
                self.age55_64,
                self.age65_74,
                self.age75_84,
                self.age85,
            )
        )


class EducationFilter(pydantic.BaseModel):
    """Filter for the education of ess participants."""

    none: bool
    primary: bool
    secondary: bool
    university: bool

    def apply_filter(self) -> bool:
        return not all(
            (
                self.none,
                self.primary,
                self.secondary,
                self.university,
            )
        )

    def get_numerical_filter(self) -> list[int]:
        ret = []

        if self.none:
            ret.append(0)

        if self.primary:
            ret.append(1)

        if self.secondary:
            ret.append([2, 3, 4, 5])

        if self.university:
            ret.append([6, 7])

        return list(itertools.chain.from_iterable(ret))


class ProfessionFilter(pydantic.BaseModel):
    """Filter for the profession of ess participants."""

    employed: bool
    unemployed: bool
    retired: bool

    def apply_filter(self) -> bool:
        return not all(
            (
                self.employed,
                self.unemployed,
                self.retired,
            )
        )

    def get_numerical_filter(self) -> list[int]:
        ret = []

        if self.employed:
            ret.append([1, 2, 7])

        if self.unemployed:
            ret.append([3, 4, 5, 8])

        if self.retired:
            ret.append([6])

        return list(itertools.chain.from_iterable(ret))


class IncomeFilter(pydantic.BaseModel):
    """Filter for the income of ess participants."""

    low: bool
    medium: bool
    high: bool

    def apply_filter(self) -> bool:
        return not all((self.low, self.medium, self.high))

    def get_numerical_filter(self) -> list[int]:
        ret = []

        if self.low:
            ret.append([1, 2, 3])

        if self.medium:
            ret.append([4, 5, 6])

        if self.high:
            ret.append([7, 8, 9, 10])

        return list(itertools.chain.from_iterable(ret))


class Filter(pydantic.BaseModel):
    """The set of all available filters."""

    selected_object: str
    gender: GenderFilter
    age: AgeFilter
    education: EducationFilter
    profession: ProfessionFilter
    income: IncomeFilter

    def get_appliable_filters(
        self,
    ) -> list[tuple[FilterObject, str]]:
        """Return all filter objects, that can be applied to the dataset.

        This does not include profession filter, as it can't implement the
        FilterObject protocol.
        """
        fo: list[tuple[FilterObject, str]] = [
            (self.gender, "nobingnd"),
            (self.age, "agea"),
            (self.education, "eisced"),
            (self.income, "hincsrca"),
            (self.profession, "mainact"),
        ]

        return [filter for filter in fo if filter[0].apply_filter()]
