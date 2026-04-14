# AI-Powered DevOps Automation Platform

A production-grade SaaS platform that leverages AI to automate infrastructure, CI/CD, and observability workflows.

## 🏗️ Architecture

The platform follows a strict 3-tier microservices-ready architecture:

1.  **Frontend (UI Layer)**: React + Vite + Tailwind CSS + Framer Motion.
2.  **Backend (Application Layer)**: Node.js (Express) for the live preview, with a reference FastAPI implementation.
3.  **Database (Data Layer)**: Firebase (Firestore + Auth) for real-time data and security.

## 🚀 Core Features

-   **AI Engine**: Integrated with Gemini 1.5 Flash for intelligent code generation and log analysis.
-   **CI/CD Generator**: Automated YAML generation for GitHub Actions and GitLab CI.
-   **K8s Manifest Generator**: AI-optimized Kubernetes configurations with resource recommendations.
-   **Log Analysis System**: Real-time anomaly detection and Root Cause Analysis (RCA).
-   **ChatOps Assistant**: Interactive DevOps helper for infrastructure queries.
-   **Web Terminal**: Simulated CLI for quick system checks.

## 🔐 Security & DevSecOps

-   **JWT/Firebase Auth**: Secure user authentication and RBAC.
-   **SAST/DAST**: Integrated SonarQube and OWASP ZAP patterns.
-   **Container Security**: Trivy scanning configurations included.

## 🛠️ Setup Instructions

### Local Development

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Configure Environment**:
    Create a `.env` file with your `GEMINI_API_KEY`.
3.  **Start Dev Server**:
    ```bash
    npm run dev
    ```

### Docker Deployment

```bash
docker build -t devops-ai-platform .
docker run -p 3000:3000 devops-ai-platform
```

## 📂 Folder Structure

- `src/components/`: Reusable UI components.
- `src/services/`: AI and API service logic.
- `server/`: Express backend implementation.
- `devops/`: Docker, K8s, Terraform, and CI/CD configurations.
- `backend/`: Reference Python (FastAPI) implementation.

## 📊 Observability

- **Prometheus**: Metrics collection.
- **Grafana**: Dashboard visualization (Config in `devops/monitoring`).
