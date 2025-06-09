"""Provide api endpoints to request data from.

Created: 10.05.2025
@author: Max Weise
"""

import os
import pathlib
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import fastapi
import uvicorn
import logging
import datetime
import json
import pydantic

import pandas as pd

from app import middleware
from app import data_model
from app.parties import countries

logger = logging.getLogger("api")
formatter = logging.Formatter(
    fmt="%(asctime)s [%(levelname)s] [%(module)s::%(funcName)s] %(message)s"
)

now = datetime.datetime.now()
file_hanlder = logging.FileHandler(
    f"{now:%Y-%m-%d_%H:%M:%S}_app.log", mode="a+", encoding="utf-8", delay=True
)
file_hanlder.setFormatter(formatter)
logger.addHandler(file_hanlder)
logger.setLevel(logging.INFO)

api = FastAPI()

origins = [
    "http://localhost:5173",  # Adresse deines Frontends
    # Falls du den Zugriff von überall erlauben willst, kannst du auch "*" nutzen (nicht empfohlen für Produktion)
    # "*"
]

api.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # erlaubt Requests von diesen Ursprüngen
    allow_credentials=True,
    allow_methods=["*"],  # erlaubt alle HTTP Methoden (GET, POST, etc.)
    allow_headers=["*"],  # erlaubt alle Header
)

FILTER_FILE = pathlib.Path("./data/json_filter")
DATA_FILE = pathlib.Path("./data/ESS11.csv")
DATA = pd.read_csv(DATA_FILE)


def _get_filter_object(filter_file: pathlib.Path) -> data_model.Filter | None:
    """Get a filter object from a json file.

    Args:
        filter_file (str | pathlib.Path): The file which contains the filter
            config.

    Return
        A filter object that  follows the config of the data present in the
        file.
    """
    if not filter_file.exists():
        return None

    with open(filter_file, "r") as f:
        lines = json.load(f)
        filter_type_adapter = pydantic.TypeAdapter(data_model.Filter)
        filter_data = filter_type_adapter.validate_json(lines)
        return filter_data


@api.get("/")
async def root():
    """Root endpoint of the api.

    Use this to check if the api is live or not.
    """
    return {"message": "api is live"}


@api.get("/filter")
async def get_filter():
    """Endpoint to acess the current filter settings."""

    if not FILTER_FILE.exists():
        logger.warning(f"The file {FILTER_FILE} does not exeist.")
        return {
            "status-code": fastapi.status.HTTP_404_NOT_FOUND,
            "data": None,
            "message": "The filter file is not found. Please create a filter config and post it to the api.",
        }

    try:
        filter_data = _get_filter_object(FILTER_FILE)
        return {
            "status-code": fastapi.status.HTTP_200_OK,
            "data": filter_data,
        }

    except Exception as e:
        logger.error(f"Reading the file produced the following error: {type(e)}")
        return {
            "status-code": fastapi.status.HTTP_500_INTERNAL_SERVER_ERROR,
            "data": None,
            "error": str(e),
        }


@api.delete("/filter")
async def remove_filter():
    """Remove filter so the data can be acessed unfiltered."""
    logger.info("Removing filter object.")
    if FILTER_FILE.exists():
        os.remove(FILTER_FILE)
        return {
            "status-code": fastapi.status.HTTP_200_OK,
            "message": "The filter has been removed sucessfully.",
        }
    else:
        return {
            "status-code": fastapi.status.HTTP_404_NOT_FOUND,
            "message": "There is no filter to be removed.",
        }


@api.post("/filter")
async def set_filter(filter: data_model.Filter):
    """Set the filter object.

    To have a valid filter obejct, a complete filter object with all
    attributes must be set.
    """
    try:
        with open(FILTER_FILE, "w+") as filter_file:
            json.dump(filter.model_dump_json(), filter_file)
    except Exception as e:
        logger.error(
            f"While writing filters to json, the following error was thrown: {e}"
        )
        return {
            "status-code": fastapi.status.HTTP_500_INTERNAL_SERVER_ERROR,
            "message": "Filter object could not be set. Plese refer to the error filed for more information.",
            "error": str(e),
        }

    return {
        "status-code": fastapi.status.HTTP_200_OK,
        "message": "Filter has been set.",
    }


@api.get("/data/trust-in-politics/")
async def get_trust_in_parlament():
    """Request data that represents a countries trust in the parlament.

    Args:
        country_name (str): The name of the country

    Returns:
        A JSON object containing the fields Parlament, Legal System, Law,
        Parties, EU
    """
    countries_ = [country for country in countries.CountriesLongNames]
    filter_object = _get_filter_object(FILTER_FILE)

    ret = {}
    for country in countries_:
        data = middleware.get_political_trust_by_country(DATA, country, filter_object)
        ret.update(data)

    return {
        "status-code": fastapi.status.HTTP_200_OK,
        "data": ret,
    }


@api.get("/data/trust-in-politics/{country_name}")
async def get_trust_in_parlament_by_contry(country_name):
    """Request data that represents a countries trust in the parlament.

    Args:
        country_name (str): The name of the country

    Returns:
        A JSON object containing the fields Parlament, Legal System, Law,
        Parties, EU
    """
    try:
        country_value = countries.CountriesLongNames(country_name)
    except ValueError as e:
        return {
            "status-code": fastapi.status.HTTP_500_INTERNAL_SERVER_ERROR,
            "data": None,
            "error": str(e),
        }

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_political_trust_by_country(DATA, country_value, filter_object)

    return {
        "status-code": fastapi.status.HTTP_200_OK,
        "data": data,
    }


@api.get("/data/parties")
async def get_party_info_of_europe():
    """Get the parties for each country in europe.

    Returns:
        A json object, that maps the results of the election (names
        of parties and election percentages).
    """
    countries_ = [country for country in countries.CountriesLongNames]
    filter_object = _get_filter_object(FILTER_FILE)

    ret = {}
    for country in countries_:
        data = middleware.get_political_orientation_by_country(
            DATA, country, filter_object
        )
        ret.update(data)

    return {
        "status-code": fastapi.status.HTTP_200_OK,
        "data": ret,
    }


@api.get("/data/parties/orientation")
async def get_parties_political_information():
    """Get information about the political parties in for each country.

    Returns:
        Tabular information about a country, its parties and their political
        orientation (left, center-left, center, center-right, right).
    """
    p = pathlib.Path("./data/ess_parties.xlsx")

    try:
        df1 = middleware.get_party_information(p)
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


@api.get("/data/parties/{country_name}")
async def get_political_parties_by_country(country_name):
    """Get election results of a country.

    Args:
        country_name (str): The name of the country
    """
    try:
        country_value = countries.CountriesLongNames(country_name)
    except ValueError as e:
        return {
            "status-code": fastapi.status.HTTP_500_INTERNAL_SERVER_ERROR,
            "data": None,
            "error": str(e),
        }

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_political_orientation_by_country(
        DATA, country_value, filter_object
    )

    return {
        "status-code": fastapi.status.HTTP_200_OK,
        "data": data,
    }


@api.get("/data/happiness")
async def get_happiness():
    """Get happiness data for every available country.

    Returns:
        A JSON object that shows metrics about the happiness for each
        country.
    """
    countries_ = [country for country in countries.CountriesLongNames]
    filter_object = _get_filter_object(FILTER_FILE)

    ret = {}
    for country in countries_:
        data = middleware.get_happiness_by_country(DATA, country, filter_object)
        ret.update(data)

    return {
        "status-code": fastapi.status.HTTP_200_OK,
        "data": ret,
    }


@api.get("/data/happiness/{country_name}")
async def get_happiness_by_country(country_name):
    """Get happiness data by country.

    Args:
        country_name (str): The name of the country
    """
    try:
        country_value = countries.CountriesLongNames(country_name)
    except ValueError as e:
        return {
            "status-code": fastapi.status.HTTP_500_INTERNAL_SERVER_ERROR,
            "data": None,
            "error": str(e),
        }

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_happiness_by_country(DATA, country_value, filter_object)

    return {
        "status-code": fastapi.status.HTTP_200_OK,
        "data": data,
    }


@api.get("/data/corona-experience")
async def get_corona_experience():
    """Get the corona experience for all countries

    The metrics are calculated as a percentage of the coutries population.
    """
    countries_ = [country for country in countries.CountriesLongNames]
    filter_object = _get_filter_object(FILTER_FILE)

    ret = {}
    for country_value in countries_:
        data = middleware.get_corona_virus_experience_by_country(
            DATA, country_value, filter_object
        )
        ret.update(data)

    return {
        "data": ret,
    }


@api.get("/data/corona-experience/{country_name}")
async def get_corona_experience_by_country(country_name):
    """Get the corona experience of the countries population.

    The metrics are calculated as a percentage of the coutries population.
    """
    try:
        country_value = countries.CountriesLongNames(country_name)
    except ValueError as e:
        return {
            "status-code": fastapi.status.HTTP_500_INTERNAL_SERVER_ERROR,
            "data": None,
            "error": str(e),
        }

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_corona_virus_experience_by_country(
        DATA, country_value, filter_object
    )

    return {
        "data": data,
    }


if __name__ == "__main__":
    uvicorn.run(api, host="0.0.0.0", port=8000)
