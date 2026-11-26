from pathlib import Path
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_PATH = BASE_DIR / "data" / "sample_emails.csv"
MODEL_PATH = BASE_DIR / "models" / "spam_model.joblib"

def build_pipeline() -> Pipeline:
    return Pipeline([
        ("tfidf", TfidfVectorizer(lowercase=True, stop_words="english", ngram_range=(1, 2), max_features=25000)),
        ("classifier", LogisticRegression(max_iter=1000, class_weight="balanced"))
    ])

def train_and_save() -> Pipeline:
    df = pd.read_csv(DATA_PATH).dropna(subset=["text", "label"])
    df["label"] = df["label"].str.lower().str.strip()
    if df["label"].nunique() < 2:
        raise ValueError("Training data must contain both spam and not_spam labels.")
    model = build_pipeline()
    model.fit(df["text"].astype(str), df["label"].astype(str))
    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    return model

def load_model() -> Pipeline:
    if MODEL_PATH.exists():
        return joblib.load(MODEL_PATH)
    return train_and_save()

def predict_email(text: str, model: Pipeline) -> dict:
    probabilities = model.predict_proba([text])[0]
    classes = list(model.classes_)
    idx = int(probabilities.argmax())
    label = str(classes[idx])
    confidence = float(probabilities[idx])
    return {
        "label": label,
        "is_spam": label == "spam",
        "confidence": round(confidence, 4),
        "message": "Likely spam" if label == "spam" else "Likely not spam"
    }
