"""Pemanggil model jam ramai (untuk REST API). Membutuhkan: pandas, numpy, scikit-learn, joblib.
Contoh:
    from predict_jam_ramai import predict
    df = predict("2026-11-01", "2026-11-30")      # DataFrame: tanggal, jam, tipe_hari, prediksi_pesanan
"""
import numpy as np, pandas as pd, joblib
from pathlib import Path

_ART = joblib.load(Path(__file__).parent / "model_jam_ramai.joblib")

def _features(dates, hours):
    f = pd.DataFrame([(d, j) for d in dates for j in hours], columns=["date", "jam"])
    dt = pd.DatetimeIndex(f.date)
    X = pd.DataFrame({"jam": f.jam.values, "dow": dt.dayofweek, "weekend": (dt.dayofweek >= 5).astype(int), "dom": dt.day,
                      "hujan": [int(_ART["season_by_month"].get(m, "Hujan") == "Hujan") for m in dt.month]})
    X["jam_x_weekend"] = X["jam"] * X["weekend"]
    X = pd.get_dummies(X, columns=["jam", "dow"], dtype=float)
    X = X.reindex(columns=_ART["columns"], fill_value=0.0)
    if _ART["linear_interaction"]:
        for c in [c for c in X.columns if c.startswith("jam_") and c != "jam_x_weekend"]:
            X[c + "_wkd"] = X[c] * X["weekend"]
    return f, X

def predict(start, end):
    dates = pd.date_range(start, end)
    f, X = _features(dates, _ART["hours"])
    f["prediksi_pesanan"] = np.clip(_ART["model"].predict(X), 0, None).round(3)
    f["tipe_hari"] = np.where(pd.DatetimeIndex(f.date).dayofweek >= 5, "akhir_pekan", "hari_kerja")
    return f.rename(columns={"date": "tanggal"})[["tanggal", "jam", "tipe_hari", "prediksi_pesanan"]]
