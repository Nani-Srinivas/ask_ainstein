<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set `GEMINI_API_KEY` in `.env.local` to your Gemini API key:
   ```text
   GEMINI_API_KEY=your_api_key_here
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app in your browser at [http://localhost:3000](http://localhost:3000).

## Restaurant Manager Dashboard

The desktop dashboard gives restaurant managers a clear view of employee food-safety training and quickly identifies who needs support:

![Ask Ainstein restaurant manager dashboard](src/assets/images/manager-dashboard-current.png)

- **Training overview:** Shows total employees, completed courses, stopped training, incomplete courses, and unopened courses.
- **Location context:** Uses a fixed “Harbor Street #04” chip for the manager view, with chain-wide KPIs clearly labelled.
- **Clear scope:** Chain-wide totals remain clearly distinguished from the illustrative restaurant and employee sample data.
- **Needs Attention:** Highlights employees who are stuck in training, have not started, or need a course-related intervention.
- **Training progress:** Compares status across teams and shows how many employees finished or dropped off.
- **Employee roster:** Lists employees, roles, course status, progress, last activity, and the next available action.
- **Training period:** Uses “Annual Food Safety Training” rather than assuming a named or confirmed training year.
- **Manager actions:** Supports filtering, exporting a CSV, opening employee details, and drafting a pre-filled manual follow-up message.

Automated reminders are not implemented. The Follow Up flow is explicitly presented as a manual or proposed workflow.

This screen is designed for a full-size office computer: the layout prioritizes scanability, status clarity, and quick follow-up over a mobile-first presentation.
