# Devanshu Dwivedi — Data Analyst Portfolio

A corporate, dark-mode portfolio for analytics, MIS reporting and business intelligence. Built with Next.js 15, React, Tailwind CSS, Framer Motion and a lightweight React Three Fiber particle scene.

## Featured work
- Business Intelligence Sales Dashboard — Excel, Pivot Tables, Pivot Charts and Slicers.
- Sales & Customer Analytics Dashboard — Power BI, DAX, Power Query and data modeling.
- Hotel Booking Demand Analysis — Python, Pandas, NumPy, Matplotlib and Seaborn.
- HR Employee Analytics Dashboard — Power BI and workforce analytics.
- IT Spend & Asset Utilization — Power BI, KPI reporting and IT finance analytics.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Contact form
1. Create a free access key at https://web3forms.com/ and set the receiving email to devanshudwivedi619@gmail.com.
2. Create `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key
   ```
3. Add the same environment variable in Vercel → Project → Settings → Environment Variables.
4. Redeploy after saving the variable. Do not commit `.env.local`.

## Production checks
```bash
npm run typecheck
npm run build
```

## Deploy to Vercel
1. Import `devanshudwivedi619/Devanshu_Dwivedi_personal_portfolio` from GitHub in Vercel.
2. Keep Framework Preset as Next.js and Root Directory as `./`.
3. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` if the contact form should send messages.
4. Deploy. Vercel will build from the repository's default branch.

## Content
Update `content/profile.json`, `content/projects.json` and `content/certifications.json`. Public claims should remain supported by the linked project documentation. Resume and approved images are in `public/assets/`.

The site uses responsive layouts, semantic sections, keyboard-accessible controls, reduced-motion support and lazy-loaded project images. Run Lighthouse on the deployed site before sharing it with recruiters.
