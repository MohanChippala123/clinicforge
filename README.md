# PreClinic

[Try PreClinic in your browser](https://preclinic.up.railway.app/)

Alex Morgan is 34 and has been feeling tired for about two months. You’re sitting across from him in the clinic. What do you ask first?

That’s where PreClinic starts. We built it for students who want to practice talking to a patient and figuring out which details matter. You can ask questions in your own words, choose what to examine, and order tests. Before you finish, you’ll need to explain how the evidence you collected supports your plan.

## Your first visit

Choose **Start lesson** to meet Alex. If you’re unsure where to begin, try asking “What’s gotten harder to do since you started feeling tired?” Then follow up on something he mentions.

The guided course walks you through four cases, with less help as you progress. **Free practice** lets you pick any of the four patients.

- **Getting around** — Use WASD to walk and drag to look around. On a phone, use the joystick and swipe to turn. To skip the walk, open **How to play** or **Room guide** and choose **Go to room**.
- **Working with a patient** — Press **E** near the patient or a workstation, or tap the action button. **Patient chart** keeps the conversation and findings together.
- **Reviewing a visit** — Submit your plan to see the debrief. Follow the evidence links back to the questions you asked and the results you collected. You can retry the case to see what changes when you take a different approach.

Graphics start on **Medium**. If walking feels choppy, try **Settings → Graphics → Low**.

> PreClinic is an educational prototype. The four fictional cases were developed with AI assistance and haven’t been clinically reviewed. The feedback is for practice only. Please don’t enter real patient information or use PreClinic for patient care.

## How the patients answer

We wanted students to be able to phrase a question a dozen different ways and still get a consistent patient history. Each case has a written set of facts and replies. When Groq is enabled, GPT-OSS 120B helps match a question to those facts. The model doesn’t invent new symptoms or test results.

The interview also works without an API key using local matching rules. With Groq enabled, questions, relevant fictional case details, and recent topic labels may be sent to Groq. If you opt into writing review, Groq also receives your explanation, selected assessment, and recorded findings.

## Run it locally

The repository includes a built copy of the React and Three.js frontend, so you only need Python 3.11+ to try it. From the repository root on macOS or Linux, run

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements.lock
APP_BASE_URL=http://127.0.0.1:8000 .venv/bin/uvicorn railway_app:app --host 127.0.0.1 --port 8000
```

Open [127.0.0.1:8000](http://127.0.0.1:8000). Use the same address as `APP_BASE_URL` so the API accepts requests from your browser. By default, attempts and accounts are stored in SQLite at `data/clinicforge.sqlite3`.

To enable Groq, set `GROQ_API_KEY` in the server environment before starting the app. The server doesn’t automatically load a `.env` file. Keep the key out of the frontend and Git.

### Working on the frontend

For live updates while editing, install Node.js 22.12+ and pnpm. Stop the server above and start FastAPI in one terminal.

```sh
APP_BASE_URL=http://127.0.0.1:5174 .venv/bin/uvicorn api.main:app --host 127.0.0.1 --port 8001
```

In a second terminal, start Vite.

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

Open [127.0.0.1:5174](http://127.0.0.1:5174). Vite forwards requests under `/api` to FastAPI on port 8001.

### Checks

Run these from the repository root after installing the frontend dependencies.

```sh
.venv/bin/python -m pytest -q tests
node --test tests/course.test.mjs
pnpm --dir web build
```

For more detail, see the [deployment guide](DEPLOYMENT.md), [asset credits and licenses](ASSET-LICENSES.md), and [project sources](SOURCES.md).
