"""Provide api endpoints to request data from.

Created: 10.05.2025
@author: Max Weise
"""

import os
import pathlib
from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware
import fastapi
import uvicorn
import logging
import datetime
import json
import pydantic

from app import custom_exceptions, middleware
from app import data_model
from app import data_manager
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
    "http://localhost:8080",
]

api.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

FILTER_FILE = pathlib.Path("./data/json_filter")

# NOTE: Add new datafiles here
FILES = [
    pathlib.Path("./data/ESS11.csv"),
]
DATA_MANAGER = data_manager.DataManager(FILES)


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
        logger.warning("The file %s does not exeist.", FILTER_FILE)
        raise fastapi.HTTPException(
            status_code=404,
            detail="The filter file is not found. Please create a filter config and post it to the api.",
        )

    try:
        filter_data = _get_filter_object(FILTER_FILE)
        return {
            "data": filter_data,
        }

    except Exception as e:
        logger.error("Reading the file produced the following error: %s", type(e))
        raise fastapi.HTTPException(status_code=500, detail=str(e))


@api.delete("/filter")
async def remove_filter():
    """Remove filter so the data can be acessed unfiltered."""
    logger.info("Removing filter object.")
    if FILTER_FILE.exists():
        os.remove(FILTER_FILE)
        return {
            "message": "The filter has been removed sucessfully.",
        }
    else:
        error_message = "There is no filter to be removed."
        logger.exception(error_message)
        raise fastapi.HTTPException(status_code=404, detail=error_message)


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
        error_message = (
            f"While writing filters to json, the following error was thrown: {e}"
        )
        logger.error(error_message)
        raise fastapi.HTTPException(status_code=500, detail=error_message)

    return {
        "message": "Filter has been set.",
    }


@api.get("/data/datasets")
async def get_available_datasets():
    state = DATA_MANAGER.get_state()
    return {
        "data": state,
    }


@api.post("/data/datasets")
async def set_available_datasets(data_set: str):
    try:
        DATA_MANAGER.current = data_set
        return {
            "message": "Key has been sucessfully set",
        }
    except KeyError as e:
        raise fastapi.HTTPException(status_code=500, detail=str(e))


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
        data = middleware.get_political_trust_by_country(
            DATA_MANAGER.current_data_set, country, filter_object
        )
        ret.update(data)

    return {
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
        raise fastapi.HTTPException(status_code=500, detail=str(e))

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_political_trust_by_country(
        DATA_MANAGER.current_data_set, country_value, filter_object
    )

    return {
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
            DATA_MANAGER.current_data_set, country, filter_object
        )
        ret.update(data)

    return {
        "data": ret,
    }


@api.get("/data/parties/orientation")
async def get_parties_political_information():
    """Get information about the political parties in for each country.

    Returns:
        Tabular information about a country, its parties and their political
        orientation (left, center-left, center, center-right, right).
    """
    countries_ = [country for country in countries.CountriesLongNames]
    filter_object = _get_filter_object(FILTER_FILE)

    ret = {}
    for country in countries_:
        data = middleware.get_political_orientation_by_country(
            DATA_MANAGER.current_data_set, country, filter_object
        )

        if not data:
            logger.error("Got no data for country = %s", country)
            continue

        ideology_data = middleware.get_political_ideology_by_country(data, country)  # type: ignore

        if not ideology_data:
            logger.error("Got no ideology data for country = %s", country)
            continue

        ret.update(ideology_data)

    return {
        "data": ret,
    }


@api.get("/data/parties/orientation/{country-name}")
async def get_parties_political_information_by_country(country_name):
    """Get information about the political parties in for each country.

    Returns:
        Tabular information about a country, its parties and their political
        orientation (left, center-left, center, center-right, right).
    """
    try:
        country_value = countries.CountriesLongNames(country_name)
    except ValueError as e:
        raise fastapi.HTTPException(status_code=500, detail=str(e))

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_political_orientation_by_country(
        DATA_MANAGER.current_data_set, country_value, filter_object
    )

    if not data:
        raise fastapi.HTTPException(status_code=500, detail="got no data")

    ideology_data = middleware.get_political_ideology_by_country(data, country_value)  # type: ignore

    return {"data": ideology_data}


@api.get("/data/parties/{country_name}")
async def get_political_parties_by_country(country_name):
    """Get election results of a country.

    Args:
        country_name (str): The name of the country
    """
    try:
        country_value = countries.CountriesLongNames(country_name)
    except ValueError as e:
        raise fastapi.HTTPException(status_code=500, detail=str(e))

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_political_orientation_by_country(
        DATA_MANAGER.current_data_set, country_value, filter_object
    )

    return {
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
        data = middleware.get_happiness_by_country(
            DATA_MANAGER.current_data_set, country, filter_object
        )
        ret.update(data)

    return {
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
        raise fastapi.HTTPException(status_code=500, detail=str(e))

    filter_object = _get_filter_object(FILTER_FILE)
    data = middleware.get_happiness_by_country(
        DATA_MANAGER.current_data_set, country_value, filter_object
    )

    return {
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
        try:
            data = middleware.get_corona_virus_experience_by_country(
                DATA_MANAGER.current_data_set, country_value, filter_object
            )
            ret.update(data)
        except custom_exceptions.DatasetMissingQuestionsError as e:
            raise fastapi.HTTPException(status_code=500, detail=str(e))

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
        raise fastapi.HTTPException(status_code=500, detail=str(e))

    filter_object = _get_filter_object(FILTER_FILE)

    try:
        data = middleware.get_corona_virus_experience_by_country(
            DATA_MANAGER.current_data_set, country_value, filter_object
        )
    except custom_exceptions.DatasetMissingQuestionsError as e:
        raise fastapi.HTTPException(status_code=500, detail=str(e))

    return {
        "data": data,
    }


if __name__ == "__main__":
    uvicorn.run(api, host="0.0.0.0", port=8000)
