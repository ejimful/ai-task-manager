# AI-Powered Task Management System (Full-Stack)

A full-stack task management application featuring a dynamic AI prioritization engine. The system utilizes a Logistic Regression-based algorithm to rank tasks based on urgency and user-defined priority.

## 🚀 Key Features
- **Dynamic AI Ranking**: Implemented a custom scoring algorithm using a **Sigmoid activation function** to map time-decay and task weights to a 0.0 - 1.0 probability-like score.
- **Full-Stack Architecture**: Built with **FastAPI** to handle non-blocking I/O operations and **React** for a high-performance, responsive UI.
- **Real-time Re-ranking**: Implemented "on-the-fly" computation where task scores are recalculated upon every fetch to ensure accurate time-sensitive ranking.
- **Containerized Environment**: Fully orchestrated with **Docker Compose**, ensuring environment parity across development and production.
- **Professional UX**: Multi-level sorting (Active vs. Completed) with automated visual feedback.

## 🛠️ Tech Stack
- **Frontend**: React.js, Lucide Icons, Axios
- **Backend**: Python, FastAPI, SQLAlchemy
- **Database**: PostgreSQL
- **DevOps**: Docker, Docker Compose

---

## 📦 Getting Started
### Option 1: Docker (Recommended)
1. Clone the repository: `git clone https://github.com/ejimful/ai-task-manager.git`
2. Launch the entire environment (Frontend, Backend, Database) with a single command:
    ```bash
    docker-compose up --build
3. Access the App: `http://localhost:3000`

### Option 2: Manual Local Setup
1. Backend (FastAPI)
    ```bash
    cd backend
    python3 -m venv venv
    source venv/bin/activate  # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    uvicorn app.main:app --reload
2. Frontend (React)
    ```bash
    cd frontend
    npm install
    npm start

---

## 🧠 The AI Logic: Sigmoid-based Prioritization
The core of the system is a mathematical model that transforms task features into a priority score $S$:

1. **Feature Extraction**: Extracts `time_remaining` (calculated from Due Date) and `base_priority`.
2. **Linear Combination**: Calculates a raw score $z$:
   $$z = w_1 \cdot \text{TimeFeature} + w_2 \cdot \text{PriorityFeature} + b$$
3. **Activation**: Applies the **Sigmoid function** to ensure a non-linear spike in priority as deadlines approach:
   $$S = \frac{1}{1 + e^{-z}}$$

---

## 🏗️ System Architecture
The application follows a decoupled, RESTful architecture:
- **React Frontend**: Manages state and provides immediate visual feedback (e.g., auto-sorting completed tasks).
- **FastAPI Backend**: Serves as a stateless API layer, handling business logic and ML calculations.
- **PostgreSQL**: Stores persistent task data with optimized DateTime fields.

---

## 📝 License
Distributed under the MIT License.