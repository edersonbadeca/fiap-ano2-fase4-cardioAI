FROM python:3.11-slim

WORKDIR /app

COPY . /app

RUN pip install tensorflow pillow numpy

EXPOSE 5000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "5000"]