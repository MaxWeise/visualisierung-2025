FROM python:3.12-slim

WORKDIR /code

COPY ./data /code/data/

COPY ./pyproject.toml /code/pyproject.toml

RUN pip install --no-cache-dir --upgrade .

COPY ./app /code/app

CMD ["fastapi", "run", "app/api.py"]

# use following command to run image: docker run -p 8000:8000 <image-name:tag>
