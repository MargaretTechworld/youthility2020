# Youthility 2020 Youth Registration Portal

A responsive regional registration portal for collecting youth research information in Sierra Leone. Regional registration is handled by Google Forms and their linked Google Sheets; this app does not create or store a custom database.

## Run locally

```powershell
npm install
npm start
```

Run the portal tests with `npm test -- --watchAll=false` and create a production build with `npm run build`.

## Configure regional forms

Replace the five values in `src/regionForms.js` with the corresponding Google Forms `viewform` URLs:

- `northern`: `NORTHERN_GOOGLE_FORM_URL`
- `north-west`: `NORTH_WEST_GOOGLE_FORM_URL`
- `eastern`: `EASTERN_GOOGLE_FORM_URL`
- `southern`: `SOUTHERN_GOOGLE_FORM_URL`
- `western-area`: `WESTERN_AREA_GOOGLE_FORM_URL`

Accepted URLs begin with `https://docs.google.com/forms/` or `https://forms.gle/`. Once replaced, the regional consent dialog enables a button that opens the Google Form in a new tab. Until then, the button clearly reports that the form is not ready.

## Shared Google Form structure

Create the same question groups in each regional Google Form. Make the region a prefilled value for that form and use conditional district choices. The regional cards identify these district groups:

- Northern Region: Bombali, Falaba, Koinadugu, Tonkolili
- North-West Region: Kambia, Karene, Port Loko
- Eastern Region: Kailahun, Kenema, Kono
- Southern Region: Bo, Bonthe, Moyamba, Pujehun
- Western Area: Western Area Urban, Western Area Rural

Recommended question groups:

- Personal information: first name, optional middle name, surname, gender, date of birth, phone, optional alternative phone, email and optional marital status.
- Location: region, district, chiefdom where applicable, ward where applicable, town or village, and current residence. Adapt chiefdom and ward choices to the district; use the relevant local council wards for Western Area Urban and Rural.
- Education: highest qualification, current educational status, institution, course or field of study, optional graduation year and professional certification. Qualification choices: No Formal Education, Primary Education, Junior Secondary School, Senior Secondary School, Technical or Vocational Education, Certificate, Diploma, Higher National Diploma, Bachelor's Degree, Master's Degree, Doctorate, Other.
- Employment: employment status, occupation or job title, optional employer, sector, self-employed status, optional business ownership and whether currently seeking work. Status choices: Employed Full-Time, Employed Part-Time, Self-Employed, Entrepreneur or Business Owner, Unemployed, Student, Apprentice or Trainee, Not Currently Seeking Employment, Other.
- Skills and interests: technical, professional, digital and vocational skills; languages spoken; interest in training, job opportunities and entrepreneurship. Use checkboxes for multiple selections.
- Optional research questions: career aspirations, areas of interest, preferred sector, youth challenges, access to training and employment, and entrepreneurship interests.

Connect each form to its designated Google Sheet. Set its submission confirmation to:

> Thank you for registering with Youthility 2020! Your information has been submitted successfully. We appreciate your contribution to our youth research and information initiative. Your participation helps contribute to a better understanding of young people in Sierra Leone.

## Privacy and safeguarding before launch

The consent gate in the portal is an additional acknowledgment before opening a configured form. Add required consent inside every Google Form as well, and link to the approved Youthility 2020 privacy notice. Replace `PRIVACY_POLICY_URL` in `src/App.js` with the approved notice URL before launch.

Do not collect unnecessary sensitive information. If participants under 18 are eligible, do not open registration until an appropriate parent or guardian permission and participant assent process has been approved and added to the relevant forms. The portal displays this safeguard reminder but does not implement a minor-verification workflow.

Google Forms and Sheets are the temporary response backend. The regional link configuration is isolated so the destination can later be replaced with a custom API and secure administrative system without redesigning the region-selection page.