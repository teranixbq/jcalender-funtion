# jcalendar-function

Single-file Node.js calendar function suitable for Google Cloud Functions and Tencent Serverless (SCF). Includes a small local server for testing.

Usage

- Start locally:

```bash
npm install
npm start
# then open http://localhost:5000/?year=2026
```

Query params:
- `year` (number) — optional; if omitted current year is used

Google Cloud Functions (HTTP)

Deploy (Node 18) — entry point is `generateAnnualCalendar`:

```bash
gcloud functions deploy generateAnnualCalendar \
  --runtime=nodejs18 \
  --trigger-http \
  --allow-unauthenticated \
  --entry-point=generateAnnualCalendar
```

Then call:

```
https://REGION-PROJECT.cloudfunctions.net/generateAnnualCalendar?year=2026
```

Tencent Serverless (SCF)

Package and upload via Console or zip+CLI. The handler name is `index.generateAnnualCalendar`.

Example zip packaging:

```bash
zip deploy.zip index.js package.json
# upload deploy.zip in Tencent SCF console and set handler to index.generateAnnualCalendar
```

If you use API Gateway to expose as HTTP, query params work the same: `?year=2026`.
# jcalender-funtion