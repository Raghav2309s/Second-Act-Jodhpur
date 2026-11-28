# Second Act Jodhpur — Website v1

Responsive React + Vite landing page.

## Run locally
1. Install Node.js LTS.
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite (usually http://localhost:5173).

Build: `npm run build`

## Before publishing
Edit `src/config.js` and add:
- Official email
- WhatsApp number (country code + number, digits only)
- Google Form URLs for senior, volunteer and partner registrations

Until a Google Form URL is added, the registration dialog clearly displays a setup notice. It does not collect or store personal information.

Create three short Google Forms. Explain why data is collected and how people can request deletion. Do not ask for Aadhaar, medical history or unnecessary sensitive information.

## Free deployment
Push the project to GitHub, import the repository into Vercel, use build command `npm run build` and output directory `dist`.

## Image attribution

The hero photograph is “20191210 Mehrangarh Fort, Jodhpur 1016 7834” by Jakub Hałun, used under CC BY-SA 4.0 via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:20191210_Mehrangarh_Fort,_Jodhpur_1016_7834.jpg

## Before public launch
- Add and test official contact details and forms.
- Test on a phone with at least two older adults.
- Check keyboard use, text zoom and contrast.
- Get explicit permission before publishing participant photos, names, stories or recordings.
- Replace the remote Unsplash hero image with a properly licensed/consented local image when available.
- The site intentionally says programmes are in development; it does not claim existing partnerships or active events.
