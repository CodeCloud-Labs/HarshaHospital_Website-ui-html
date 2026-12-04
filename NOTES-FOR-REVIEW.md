# Harsha Hospital site: items to confirm before going live
All content comes only from the printed brochure. Please confirm with the hospital:
1. ISO: the front cover says "ISO 9001:2015" and the back cover says "ISO 9001:2008". The site says only "ISO 9001 certified". Confirm the correct standard and certificate.
2. The front cover shows a DAC (Dubai Accreditation Centre) logo. Not claimed on the site; confirm before using it.
3. OPD timings are not on the brochure. Set them in js/site-config.js (the booking form accepts any time until then).
4. Doctor spellings and qualifications were read from the brochure (e.g. "Wazeer-ur-Rahman", "Akeela Yasmin"). Confirm each doctor is currently practising there and agrees to be listed.
5. Logo: a simple placeholder mark is used (images/logo.svg/png). Replace with the real logo file.
6. Photos: none used. Send real photos of the building, OT, ICU, NICU, dialysis, reception.
7. Social links (YouTube "Harsha Hospital Lucknow", Facebook): add URLs in js/social-config.js.
8. Privacy Policy is a draft; have it reviewed.
9. Website https://www.harshahospitallko.com and email harshahospital1@gmail.com are taken from the brochure. Domain in canonical/sitemap/OG assumes the website above.
10. Site is noindex. Run: python3 tools/go-live.py
11. Logo: the supplied logo is now used (header, footer, favicon, app icon). 
12. Photos are illustrative stock photos (Unsplash) loaded from the web. To keep them inside your own folder, run on your computer: python3 tools/localize-images.py   Replace with the hospital's own photos when available.
