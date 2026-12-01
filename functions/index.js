const functions = require('firebase-functions');
const cors = require('cors');
const nodemailer = require('nodemailer');

const REGION = process.env.FUNCTION_REGION || 'asia-south1';

const getConfig = () => {
  const cfg = typeof functions.config === 'function' ? functions.config() : {};
  return {
    smtpHost: process.env.SMTP_HOST || cfg.smtp?.host,
    smtpPort: process.env.SMTP_PORT || cfg.smtp?.port,
    smtpUser: process.env.SMTP_USER || cfg.smtp?.user,
    smtpPass: process.env.SMTP_PASS || cfg.smtp?.pass,
    emailTo: process.env.EMAIL_TO || cfg.email?.to || 'admission@ssnmr.in',
    emailFrom: process.env.EMAIL_FROM || cfg.email?.from,
    allowedOrigins: process.env.ALLOWED_ORIGINS || cfg.cors?.origins || ''
  };
};

const parseOrigins = (value) =>
  value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const buildCors = () => {
  const { allowedOrigins } = getConfig();
  const allowList = parseOrigins(allowedOrigins);
  return cors({
    origin: (origin, callback) => {
      if (!origin || allowList.length === 0) {
        return callback(null, true);
      }
      if (allowList.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
  });
};

const corsHandler = buildCors();
let transporter;

const getTransporter = () => {
  if (transporter) {
    return transporter;
  }
  const { smtpHost, smtpPort, smtpUser, smtpPass } = getConfig();
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number(smtpPort),
    secure: Number(smtpPort) === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });
  return transporter;
};

const sendMail = async ({ subject, body, replyTo }) => {
  const { emailFrom, emailTo, smtpUser } = getConfig();
  const client = getTransporter();
  if (!client) {
    return { ok: false, status: 500, message: 'Email service is not configured yet.' };
  }

  await client.sendMail({
    from: emailFrom || smtpUser,
    to: emailTo || smtpUser,
    replyTo,
    subject,
    text: body
  });

  return { ok: true, status: 200, message: 'Thanks! Your inquiry has been sent.' };
};

const handleRequest = (handler) => (req, res) => {
  corsHandler(req, res, async () => {
    if (req.method === 'OPTIONS') {
      return res.status(204).send('');
    }
    if (req.method !== 'POST') {
      return res.status(405).json({ ok: false, message: 'Method not allowed.' });
    }
    try {
      await handler(req, res);
    } catch (error) {
      console.error('Function error:', error);
      return res.status(500).json({ ok: false, message: 'Something went wrong. Please try again.' });
    }
  });
};

exports.contactForm = functions.region(REGION).https.onRequest(
  handleRequest(async (req, res) => {
    const { name, phone, email, course, message, company } = req.body || {};

    if (company) {
      return res.json({ ok: true, message: 'Thanks! We will be in touch shortly.' });
    }

    if (!name || !phone || !email || !message) {
      return res.status(400).json({ ok: false, message: 'Please fill in all required fields.' });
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

    const result = await sendMail({ subject, body, replyTo: email });
    return res.status(result.status).json({ ok: result.ok, message: result.message });
  })
);

exports.admissionForm = functions.region(REGION).https.onRequest(
  handleRequest(async (req, res) => {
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

    const result = await sendMail({ subject, body, replyTo: email });
    const message = result.ok ? 'Application submitted successfully.' : result.message;
    return res.status(result.status).json({ ok: result.ok, message });
  })
);
