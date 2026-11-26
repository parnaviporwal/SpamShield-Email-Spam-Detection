# SpamShield — Email Spam Detection

SpamShield is a full-stack machine learning application that classifies email messages as **Spam** or **Not Spam**. Users can paste email content into the web interface and receive a prediction with a model confidence score.

The project demonstrates text preprocessing, machine learning classification, REST API development, and frontend-backend integration.

## Features

- Email text input and analysis
- Spam and legitimate email classification
- Machine learning prediction with confidence score
- Responsive React user interface
- Loading state and error handling
- Clear and scan-another-email actions
- FastAPI backend with health-check endpoint
- Interactive API documentation through Swagger UI
- Automatic model training when a saved model is unavailable

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- Lucide React

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic

### Machine Learning
- Scikit-learn
- TF-IDF Vectorizer
- Logistic Regression
- Pandas
- Joblib

## How It Works

1. The user pastes an email message into the frontend.
2. React sends the email text to the FastAPI prediction endpoint.
3. TF-IDF converts the text into numerical features.
4. Logistic Regression predicts the email class.
5. The API returns the classification and confidence score.
6. The frontend displays the result.

## Project Structure

```text
SpamShield/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── model.py
│   │   └── train.py
│   ├── data/
│   │   └── sample_emails.csv
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or newer
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/SpamShield-Email-Spam-Detection.git
cd SpamShield-Email-Spam-Detection
```

### 2. Set up the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
```

If PowerShell blocks virtual environment activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Start the API:

```powershell
uvicorn app.main:app --reload
```

The backend runs at:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

### 3. Set up the frontend

Open a second terminal from the project root:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

If PowerShell blocks npm scripts, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the URL shown by Vite, usually:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/health` | Backend and model health |
| POST | `/predict` | Predict email classification |

### Prediction Request

```json
{
  "text": "Congratulations! You have won a free prize."
}
```

### Prediction Response

```json
{
  "label": "spam",
  "is_spam": true,
  "confidence": 0.91,
  "message": "Likely spam"
}
```

The confidence value is an example. Actual predictions depend on the trained model.

## Machine Learning Approach

SpamShield uses a Scikit-learn pipeline consisting of:

- TF-IDF text vectorization
- Lowercase text processing
- English stop-word removal
- Unigram and bigram features
- Logistic Regression classification

The model is trained using the sample dataset located at:

`backend/data/sample_emails.csv`

If a saved model is not available, the backend automatically trains a model from the included dataset.

## Dataset and Limitations

The included dataset is a small demonstration dataset containing labeled spam and not-spam email examples.

This project is intended for educational and portfolio purposes. The model may make incorrect predictions and should not be considered a production-grade email security system.

Future improvements could include:
- Larger and more representative datasets
- Phishing and promotional email classification
- Model evaluation using precision, recall, F1-score, and confusion matrix
- Prediction history
- User authentication
- Email service integration

## Privacy

The application analyzes the text submitted by the user. Avoid submitting sensitive or confidential emails to any publicly deployed demonstration.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
