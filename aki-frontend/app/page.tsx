"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    sex: 1,
    diabetes: 0,
    hypertension: 0,
    heart_failure: 0,
    chronic_kidney_disease: 0,
    liver_disease: 0,
    baseline_creatinine_mg_dL: 1.2,
    map_trend: -2.5,
    num_comorbidities: 0,
    mean_map: 75,
    min_map: 60,
  });

  const [result, setResult] = useState<{
    prediction: number;
    probability: number;
  } | null>(null);

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: Number(value),
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  console.log("BUTTON CLICKED");

  setLoading(true);
  setResult(null);

  try {
    const response = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    console.log("RESPONSE STATUS:", response.status);

    const data = await response.json();

    console.log("RESPONSE DATA:", data);
    
    if (!response.ok) {
      throw new Error(data.detail || "Prediction failed");
    }

    setResult(data);

  } catch (error) {
    console.error("ERROR:", error);
    alert("خطا در ارتباط با FastAPI");
  } finally {
    setLoading(false);
  }
};

console.log("RENDER - result state:", result);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          AKI Prediction System
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Acute Kidney Injury Prediction
        </p>
        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium">Sex</label>
              <select
                name="sex"
                value={form.sex}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >
                <option value={1}>Male</option>
                <option value={0}>Female</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Diabetes</label>
              <select
                name="diabetes"
                value={form.diabetes}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Hypertension</label>
              <select
                name="hypertension"
                value={form.hypertension}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Heart Failure</label>
              <select
                name="heart_failure"
                value={form.heart_failure}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Chronic Kidney Disease
              </label>
              <select
                name="chronic_kidney_disease"
                value={form.chronic_kidney_disease}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Liver Disease
              </label>
              <select
                name="liver_disease"
                value={form.liver_disease}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Baseline Creatinine (mg/dL)
              </label>
              <input
                type="number"
                step="0.01"
                name="baseline_creatinine_mg_dL"
                value={form.baseline_creatinine_mg_dL}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                MAP Trend
              </label>
              <input
                type="number"
                step="0.01"
                name="map_trend"
                value={form.map_trend}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Number of Comorbidities
              </label>
              <input
                type="number"
                name="num_comorbidities"
                value={form.num_comorbidities}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Mean MAP
              </label>
              <input
                type="number"
                step="0.01"
                name="mean_map"
                value={form.mean_map}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Minimum MAP
              </label>
              <input
                type="number"
                step="0.01"
                name="min_map"
                value={form.min_map}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full rounded-lg bg-blue-600 p-4 text-lg font-bold text-white hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Predicting..." : "Predict AKI"}
          </button>

        </form>

        {result !== null && (
          <div className="mt-8 rounded-xl bg-gray-100 p-6 text-center">

            <h2 className="mb-4 text-2xl font-bold">
              Prediction Result
            </h2>

            <p className="text-lg">
              Prediction:{" "}
              <strong>
                {result.prediction === 1
                  ? "AKI Risk"
                  : "No AKI Risk"}
              </strong>
            </p>

            <p className="mt-2 text-lg">
              Probability:{" "}
              <strong>
                {(result.probability * 100).toFixed(2)}%
              </strong>
            </p>

          </div>
        )}

      </div>
    </main>
  );
}