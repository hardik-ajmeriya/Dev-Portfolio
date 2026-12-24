/**
 * ENQUIRY FORM VALIDATION
 * ---------------------------------------------------------------
 * The contact form's rules. They used to be a yup schema run through
 * @hookform/resolvers. Same rules, same messages, same trimming — written out
 * by hand because yup and its helpers were ~31 KB of the page's JavaScript,
 * which every visitor downloaded and parsed on load to validate eight fields
 * at the bottom of the page. Lighthouse listed it as unused JavaScript.
 *
 * Before yup was removed, this function was run against the old schema on 75
 * inputs (empty, whitespace-only, emoji, edge-case emails, 29- and
 * 30-character messages, missing fields) and matched it on every returned
 * value and every message.
 *
 * react-hook-form accepts any function with this shape as a resolver: return
 * the cleaned values when valid, or an errors object keyed by field name.
 * Kept out of Contact.jsx so it can be tested in plain Node, and so that file
 * only exports components (React Fast Refresh needs that).
 */

// The WHATWG/HTML email pattern — exactly the one yup's .email() used.
const EMAIL = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// Trimmed before checking, and submitted trimmed, as yup's .trim() did.
const TRIMMED = ['name', 'email', 'company', 'message'];

export function validateEnquiry(raw) {
  const values = { ...raw };
  for (const key of TRIMMED) {
    if (typeof values[key] === 'string') values[key] = values[key].trim();
  }

  const errors = {};
  const fail = (field, type, message) => {
    errors[field] = { type, message };
  };

  if (!values.name) fail('name', 'required', 'Please enter your full name.');
  else if (values.name.length < 2) fail('name', 'min', 'Please enter your full name.');

  if (!values.email) fail('email', 'required', 'Please enter a valid business email.');
  else if (!EMAIL.test(values.email)) fail('email', 'email', 'Please enter a valid business email.');

  if (!values.projectType) fail('projectType', 'required', 'Please select a project type.');
  if (!values.budget) fail('budget', 'required', 'Please select an estimated budget.');
  if (!values.timeline) fail('timeline', 'required', 'Please select a project timeline.');

  if (!values.message) fail('message', 'required', 'Please describe your project.');
  else if (values.message.length < 30) {
    fail('message', 'min', 'Project overview must contain at least 30 characters.');
  }

  // The honeypot (botcheck) and anything else pass through untouched.
  return Object.keys(errors).length ? { values: {}, errors } : { values, errors: {} };
}
