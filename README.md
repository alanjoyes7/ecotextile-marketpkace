# EcoTextile Marketplace

A marketplace prototype for textile offcuts and surplus fabric. Sellers can upload material photos, review a proposed classification, and publish a listing. Buyers can browse existing listings.

[Browse the sample marketplace](https://alanjoyes-ecotextile.onrender.com/)

The public build opens a credential-free marketplace with fictional lots, category filters and a persistent shortlist. Set `VITE_MARKETPLACE_DEMO=true` to force browser demo mode.

## Run locally

Requires Node.js 20+ and a Firebase project. Enable Firebase Authentication, Firestore, and Storage. Use a separate Firebase project for demo data.

1. Copy `backend/.env.example` to `backend/.env` and fill in the Firebase Admin settings. Add `OPENAI_API_KEY` to enable AI classification.
2. Copy `frontend/.env.example` to `frontend/.env.local` and fill in the Firebase web settings.
3. In `backend/`, run `npm ci && npm start`.
4. In `frontend/`, run `npm ci && npm run dev`. Open the Vite URL. Use `npm run build` to verify the production bundle.

The frontend is built with React and Vite. The Express API exposes `GET /health` and routes under `/api/classification` and `/api/waste`. Its rule engine provides classification logic alongside the optional AI service. Firebase handles identity and data storage. In the configured application, sign in to upload fabric, manage your listings, or view the seller dashboard. Material and reuse suggestions are estimates.

See [LICENSE.txt](LICENSE.txt) for the project license.

The hosted demo links to optional accounts. See the [portfolio account setup](https://github.com/alanjoyes7/alanjoyes7#optional-portfolio-accounts) to activate email/password authentication with Firebase Spark. The public demo remains available and does not share or sync its sample data with the account page.
