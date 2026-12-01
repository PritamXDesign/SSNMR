const path = require('path');
const express = require('express');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  EMAIL_TO,
  EMAIL_FROM
} = process.env;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const staticRoot = path.join(__dirname, '..');
app.use(express.static(staticRoot, { extensions: ['html'] }));

const buildTransporter = () => {
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });
};

app.post('/api/contact', async (req, res) => {
  const { name, phone, email, course, message, company } = req.body || {};

  if (company) {
    return res.json({ ok: true, message: 'Thanks! We will be in touch shortly.' });
  }

  if (!name || !phone || !email || !message) {
    return res.status(400).json({ ok: false, message: 'Please fill in all required fields.' });
  }

  const transporter = buildTransporter();
  if (!transporter) {
    return res.status(500).json({ ok: false, message: 'Email service is not configured yet.' });
  }

  const subject = 'New Admissions Inquiry - Sanmat School of Nursing & Medical Research';
  const body = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Course: ${course || 'Not specified'}`,
    '',
    'Message:',
    message
  ].join('\n');

  try {
    await transporter.sendMail({
      from: EMAIL_FROM || SMTP_USER,
      to: EMAIL_TO || SMTP_USER,
      replyTo: email,
      subject,
      text: body
    });

    return res.json({ ok: true, message: 'Thanks! Your inquiry has been sent.' });
  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({ ok: false, message: 'Something went wrong. Please try again.' });
  }
});

app.post('/api/admission', async (req, res) => {
  const {
    company,
    course,
    name,
    email,
    mobile,
    guardianName,
    guardianPhone,
    dob,
    gender,
    category,
    qualification,
    address,
    tenthBoard,
    tenthYear,
    tenthMarks,
    twelfthBoard,
    twelfthYear,
    twelfthMarks,
    paymentMode,
    txn,
    confirm
  } = req.body || {};

  if (company) {
    return res.json({ ok: true, message: 'Thanks! We will be in touch shortly.' });
  }

  if (!course || !name || !email || !mobile || !guardianName || !guardianPhone || !dob || !gender || !category || !qualification || !address || !tenthBoard || !tenthYear || !tenthMarks || !paymentMode || !confirm) {
    return res.status(400).json({ ok: false, message: 'Please fill in all required fields.' });
  }

  const transporter = buildTransporter();
  if (!transporter) {
    return res.status(500).json({ ok: false, message: 'Email service is not configured yet.' });
  }

  const subject = 'New Admission Application - Sanmat School of Nursing & Medical Research';
  const body = [
    `Course: ${course}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Mobile: ${mobile}`,
    `Guardian Name: ${guardianName}`,
    `Guardian Phone: ${guardianPhone}`,
    `DOB: ${dob}`,
    `Gender: ${gender}`,
    `Category: ${category}`,
    `Highest Qualification: ${qualification}`,
    `Address: ${address}`,
    '',
    `10th Board: ${tenthBoard}`,
    `10th Year: ${tenthYear}`,
    `10th Marks: ${tenthMarks}`,
    `12th Board: ${twelfthBoard || 'Not provided'}`,
    `12th Year: ${twelfthYear || 'Not provided'}`,
    `12th Marks: ${twelfthMarks || 'Not provided'}`,
    '',
    `Payment Mode: ${paymentMode}`,
    `Transaction ID: ${txn || 'Not provided'}`,
    `Consent: ${confirm ? 'Yes' : 'No'}`
  ].join('\n');

  try {
    await transporter.sendMail({
      from: EMAIL_FROM || SMTP_USER,
      to: EMAIL_TO || SMTP_USER,
      replyTo: email,
      subject,
      text: body
    });

    return res.json({ ok: true, message: 'Application submitted successfully.' });
  } catch (error) {
    console.error('Admission form error:', error);
    return res.status(500).json({ ok: false, message: 'Something went wrong. Please try again.' });
  }
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
