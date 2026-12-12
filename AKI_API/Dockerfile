
FROM python:3.11-slim AS builder

WORKDIR /app


COPY requirements.txt .

RUN pip install --no-cache-dir --prefix=/install -r requirements.txt


FROM python:3.11-slim AS runtime

WORKDIR /app

RUN useradd --system --create-home app


COPY --from=builder /install /usr/local


COPY main.py .
COPY model_deploy.pkl .
COPY scaler_deploy.pkl .

USER app

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]