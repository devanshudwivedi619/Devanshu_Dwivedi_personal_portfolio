# Devanshu Dwivedi — Data Analyst Portfolio

Crimson AI: an immersive, crimson-accented portfolio focused on verified analytics projects and professional evidence.

## Selected work
1. Business Intelligence Sales Dashboard — Advanced Excel, Pivot Tables, Pivot Charts and Slicers.
2. Sales & Customer Analytics Dashboard — Power BI, DAX, Power Query and data modeling.
3. Hotel Booking Demand Analysis — Python, Pandas, NumPy, Matplotlib and Seaborn.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Contact form setup
1. Create a free access key at https://web3forms.com/.
2. Enter `devanshudwivedi619@gmail.com` as the receiving email.
3. Verify the email and copy the generated access key.
4. Put it in `.env.local` as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=...`.
5. For hosted builds, add the same variable to the hosting provider's build environment. Do not commit `.env.local`.

The access key is designed to be used by a browser form. Never put private API secrets in client-side code.

## Build
```bash
npm run typecheck
npm run build
```

The project is configured for static export under `/Devanshu_Dwivedi_personal_portfolio`. GitHub Pages / Actions deployment is not enabled by this repository bundle; owner approval is required first.

## Content updates
Edit `content/profile.json`, `content/projects.json` and `content/certifications.json`. Replace approved images and documents in `public/assets/`. Keep all public claims supported by project evidence.

## Accessibility and performance
The site includes responsive layouts, semantic sections, keyboard-usable links and controls, alt text, lazy-loaded project images, a reduced-motion fallback and a reduced particle count. Run Lighthouse on the deployed site before launch.
