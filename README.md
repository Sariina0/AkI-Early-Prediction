# AKI Early Prediction System

An AI-powered system for predicting the risk of Acute Kidney Injury (AKI) using machine learning, with a web-based interface and containerized deployment.

## Overview

Acute Kidney Injury (AKI) is a serious medical condition characterized by a sudden decline in kidney function. Early identification of patients at risk can help healthcare professionals take preventive measures and improve patient outcomes.

This project aims to develop a machine learning-based system that predicts the risk of AKI using clinical and patient-related features.

The project integrates Machine Learning, Backend Development, Frontend Development, and Docker to provide an end-to-end prediction system.

## Project Objectives

- Predict the risk of Acute Kidney Injury using clinical data.
- Develop and deploy a machine learning model.
- Build a RESTful API for model integration.
- Create a web-based interface for interacting with the prediction system.
- Containerize the application using Docker.
- Manage multiple services using Docker Compose.

## Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Science | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| Backend | FastAPI |
| Frontend | Next.js |
| Containerization | Docker |
| Orchestration | Docker Compose |
| API Documentation | Swagger UI |
| Version Control | Git & GitHub |

## Machine Learning

The machine learning component focuses on predicting AKI risk based on patient clinical information.

### Features

The model uses the following features:

- Sex
- Diabetes
- Hypertension
- Heart Failure
- Chronic Kidney Disease
- Liver Disease
- Baseline Creatinine
- MAP Trend
- Mean MAP
- Minimum MAP
- Number of Comorbidities

### Model Development

Several machine learning models were explored during development.

The current deployment model is:

**Logistic Regression**

The trained model and its corresponding scaler are saved as separate files for use in the prediction API.

Current deployment artifacts:

- `model_deploy.pkl`
- `scaler_deploy.pkl`

## Backend Development

The backend is developed using **FastAPI**.

Its main responsibility is to receive patient information, preprocess the input using the saved scaler, and pass it to the trained machine learning model.

### API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | `/predict` | Predicts the probability of AKI risk |

The API returns a prediction result containing the estimated AKI risk probability.

Interactive API documentation is available through Swagger UI.

## Frontend Development

The frontend is developed using **Next.js**.

Its purpose is to provide a user-friendly interface for interacting with the prediction system.

Current functionality includes:

- Collecting patient information.
- Sending input data to the FastAPI backend.
- Receiving prediction results.
- Displaying the estimated AKI risk.

## Docker & Containerization

Docker was used to containerize both the backend and frontend applications.

### Implemented Components

- Backend Dockerfile
- Frontend Dockerfile
- Docker Compose configuration
- `.dockerignore` configuration

### Docker Compose

Docker Compose is used to manage and run both services together.

The application consists of two main containers:

- `aki-backend`
- `aki-frontend`

The services communicate with each other to provide the complete prediction workflow.

### Docker Hub

The project images have been built and published to Docker Hub:

- Backend: `sarina0/aki-backend:1.0`
- Frontend: `sarina0/aki-frontend:1.0`

The backend image is public, while the frontend image is currently private.

## Running the Project

Make sure Docker and Docker Compose are installed.

Clone the repository:

```bash
git clone <repository-url>
cd AKI-Early-Prediction
```

Start the application:

```bash
docker compose up -d
```

The application services use the following ports:

| Service | Port |
|---|---|
| Frontend | 3000 |
| Backend | 8000 |

To access the interactive API documentation, use the backend's Swagger UI at `/docs`.

To stop the containers:

```bash
docker compose down
```

## Project Status

This project is currently under development.

### Completed

- Initial machine learning development.
- Model training and selection.
- Saving the trained model and scaler.
- FastAPI backend implementation.
- Prediction endpoint development.
- Next.js frontend implementation.
- Frontend and backend integration.
- Backend and frontend Dockerization.
- Docker Compose configuration.
- Running and testing the containerized application.
- Building Docker images.
- Publishing Docker images to Docker Hub.

### Future Improvements

- Further machine learning model evaluation and optimization.
- Improving prediction performance.
- Enhancing the frontend user interface.
- Improving API validation and error handling.
- Implementing automated testing.
- Setting up CI/CD pipelines.
- Improving deployment and monitoring.

## Disclaimer

This project is a research and development prototype and is not intended for direct clinical diagnosis or medical decision-making.

## Author

**Sarina Khoshnezhad**

Computer Engineering Student

Interested in Machine Learning, Data Analysis, and AI Engineering.