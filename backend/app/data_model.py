"""Define data objects.

Created: 29.05.2025
@author: Max Weise
"""

from pandas.core.frame import itertools
import pydantic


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
        """Get the filter configuration as numerical representation.

        Returns:
            A list containing the numerical labels for each criteria.
        """
        ret = []

        if self.male:
            ret.append(1)

        if self.female:
            ret.append(2)

        if self.diverse:
            ret.append(3)

        return ret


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
        """Get the filter configuration as numerical representation.

        Returns:
            A list containing the numerical labels for each criteria.
        """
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
