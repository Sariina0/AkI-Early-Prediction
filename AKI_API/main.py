from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd

app = FastAPI(title="AKI Prediction API")


# اجازه اتصال Frontend به FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Load model and scaler
model = joblib.load("model_deploy.pkl")
scaler = joblib.load("scaler_deploy.pkl")


class PatientData(BaseModel):
    sex: int
    diabetes: int
    hypertension: int
    heart_failure: int
    chronic_kidney_disease: int
    liver_disease: int
    baseline_creatinine_mg_dL: float
    map_trend: float
    num_comorbidities: int
    mean_map: float
    min_map: float


@app.get("/")
def root():
    return {"message": "AKI Prediction API is running"}


@app.post("/predict")
def predict(data: PatientData):

    features = pd.DataFrame([{
        "sex": data.sex,
        "diabetes": data.diabetes,
        "hypertension": data.hypertension,
        "heart_failure": data.heart_failure,
        "chronic_kidney_disease": data.chronic_kidney_disease,
        "liver_disease": data.liver_disease,
        "baseline_creatinine_mg_dL": data.baseline_creatinine_mg_dL,
        "map_trend": data.map_trend,
        "num_comorbidities": data.num_comorbidities,
        "mean_map": data.mean_map,
        "min_map": data.min_map
    }])

    scaled_columns = [
        "baseline_creatinine_mg_dL",
        "map_trend",
        "mean_map",
        "min_map"
    ]

    features[scaled_columns] = scaler.transform(
        features[scaled_columns]
    )

    prediction = model.predict(features)[0]

    probability = model.predict_proba(features)[0][1]

    return {
        "prediction": int(prediction),
        "probability": float(probability)
    }