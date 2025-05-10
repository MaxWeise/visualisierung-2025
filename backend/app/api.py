"""Provide api endpoints to request data from.

Created: 10.05.2025
@author: Max Weise
"""

import pathlib
from fastapi import FastAPI
import fastapi

import pandas as pd

import app.middleware

api = FastAPI()


@api.get("/")
async def root():
    """Root endpoint of the api.

    Use this to check if the api is live or not.
    """
    return {"message": "api is live"}


@api.get("/data")
async def get_ess_data():
    """Enpoint to request data from.

    This is the root endpoint for data access. Get requests on this endpoint
    will give you the full data set.
    """
    return {"message": "api is live"}


@api.get("/data/parties")
async def get_political_party_category():
    """Get information about the political parties in for each country."""
    p = pathlib.Path("./data/ess_parties.xlsx")

    try:
        df1 = app.middleware.get_party_information(p)
        return {
            "status-code": fastapi.status.HTTP_200_OK,
            "data": df1,  # type: ignore
        }
    except FileNotFoundError as e:
        return {
            "status-code": fastapi.status.HTTP_500_INTERNAL_SERVER_ERROR,
            "data": None,
            "error": str(e),
        }
