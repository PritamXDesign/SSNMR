Firebase backend (functions only)

This project uses Firebase Cloud Functions for form submissions. Hosting stays on GoDaddy.

Project
- Firebase project ID: YOUR_FIREBASE_PROJECT_ID
- Functions source: sanmatsnmr/functions
- Region: asia-south1 (change FUNCTION_REGION if you want another region)

Deploy steps (local machine)
1) Install Firebase CLI
2) From the sanmatsnmr folder:
   firebase use YOUR_FIREBASE_PROJECT_ID
   firebase deploy --only functions

SMTP configuration
Set SMTP values (one time) using Firebase Functions config:
  firebase functions:config:set \
    smtp.host="YOUR_SMTP_HOST" \
    smtp.port="YOUR_SMTP_PORT" \
    smtp.user="YOUR_SMTP_USER" \
    smtp.pass="YOUR_SMTP_PASS" \
    email.to="admission@ssnmr.in" \
    email.from="YOUR_FROM_EMAIL" \
    cors.origins="https://yourdomain.com,https://www.yourdomain.com"

Notes
- If cors.origins is omitted, all origins are allowed.
- Update form actions if you change region:
  https://asia-south1-YOUR_FIREBASE_PROJECT_ID.cloudfunctions.net/contactForm
  https://asia-south1-YOUR_FIREBASE_PROJECT_ID.cloudfunctions.net/admissionForm
