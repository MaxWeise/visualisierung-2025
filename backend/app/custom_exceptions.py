"""Define project specific exceptions in here.

Created: 08.06.2025
@author: Max Weise
"""


class DatasetMissingQuestionsError(Exception):
    """The necessary questions are not present in the ESS dataset."""

    ...
