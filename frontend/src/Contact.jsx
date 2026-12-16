import { useState } from 'react'
 
// ---- Edit these two if needed ----
const GITHUB_URL = 'https://github.com/Kavitha-Jayapandian' // <-- replace with your real GitHub profile URL
const LINKEDIN_URL = 'https://www.linkedin.com/in/kavitha-j-36073b355'
const EMAIL = 'kavijayam12@gmail.com'
 
// EmailJS public values (set in .env locally and in Render's Environment tab)
// Vite reads these when the site is BUILT, so after changing them you must restart
// `npm run dev` (locally) or redeploy (on Render). Quotes/spaces are stripped.
function cleanEnv(value) {
  return String(value ?? '').trim().replace(/^["']|["']$/g, '')
}
 
const EMAILJS_SERVICE_ID = cleanEnv(import.meta.env.VITE_EMAILJS_SERVICE_ID)
const EMAILJS_TEMPLATE_ID = cleanEnv(import.meta.env.VITE_EMAILJS_TEMPLATE_ID)
const EMAILJS_PUBLIC_KEY = cleanEnv(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
 
const EMAILJS_SEND_URL = 'https://api.emailjs.com/api/v1.0/email/send'
const SEND_TIMEOUT_MS = 15000
 
// Names of any EmailJS settings that did not reach the build
function missingConfig() {
  const missing = []
  if (!EMAILJS_SERVICE_ID) missing.push('VITE_EMAILJS_SERVICE_ID')
  if (!EMAILJS_TEMPLATE_ID) missing.push('VITE_EMAILJS_TEMPLATE_ID')
  if (!EMAILJS_PUBLIC_KEY) missing.push('VITE_EMAILJS_PUBLIC_KEY')
  return missing
}
 
// Turns an EmailJS error into a hint for the site owner (shown in the browser
// console only; recruiters see a friendly message instead).
function explainEmailJsError(status, body) {
  const text = (body || '').toLowerCase()
  if (text.includes('public key') || text.includes('user_id') || text.includes('user id')) {
    return 'The Public Key is wrong. Copy it again from EmailJS > Account > General.'
  }
  if (text.includes('service id') || text.includes('service_id')) {
    return 'The Service ID is wrong or the service was deleted. Check EmailJS > Email Services.'
  }
  if (text.includes('template id') || text.includes('template_id')) {
    return 'The Template ID is wrong. Check EmailJS > Email Templates.'
  }
  if (text.includes('recipient') || text.includes('to_email') || status === 422) {
    return 'The template has no recipient. Set "To Email" in the template to your Gmail address.'
  }
  if (status === 412 || text.includes('gmail_api') || text.includes('insufficient authentication')) {
    return 'Gmail permission problem. In EmailJS > Email Services, reconnect Gmail and tick the "Send email on your behalf" permission.'
  }
  if (status === 403 || text.includes('origin') || text.includes('domain')) {
    return 'EmailJS refused this website. Check Account > Security: the allowed domain must match this site exactly (no https://, no trailing slash).'
  }
  if (status === 429) {
    return 'EmailJS rate limit reached. Wait a minute and try again.'
  }
  if (status === 400) {
    return 'EmailJS rejected the request (400). Re-check the Service ID, Template ID and Public Key.'
  }
  return `EmailJS returned status ${status}.`
}
 
const PURPOSES = [
  'Job opportunity',
  'Interview',
  'Internship',
  'Other',
]
 
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
 
const emptyForm = { name: '', company: '', email: '', purpose: '', message: '' }
 
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </svg>
  )
}
 
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  )
}
 
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M3.5 7l8.5 6.2L20.5 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
 
function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.company.trim()) errors.company = 'Please enter your company name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.purpose) errors.purpose = 'Please choose a reason for contact.'
  if (!values.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.'
  }
  return errors
}
 
function Contact() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')
 
  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
    if (status === 'success' || status === 'error') setStatus('idle')
  }
 
  async function handleSubmit(event) {
    event.preventDefault()
    if (status === 'loading') return
 
    const foundErrors = validate(values)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) {
      const firstField = Object.keys(foundErrors)[0]
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }
 
    const missing = missingConfig()
    if (missing.length > 0) {
      console.error(
        `[Contact form] Missing EmailJS settings: ${missing.join(', ')}. ` +
          'Add them to .env (local) or Render > Environment, then restart/redeploy so the build picks them up.',
      )
      setErrorMessage(
        import.meta.env.DEV
          ? `Dev note: missing ${missing.join(', ')} in your .env file. Restart npm run dev after adding them.`
          : `The message form isn't available right now. Please email me directly at ${EMAIL}.`,
      )
      setStatus('error')
      return
    }
 
    setStatus('loading')
    setErrorMessage('')
 
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS)
 
    try {
      const response = await fetch(EMAILJS_SEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: values.name.trim(),
            company: values.company.trim(),
            from_email: values.email.trim(),
            reply_to: values.email.trim(),
            purpose: values.purpose,
            message: values.message.trim(),
          },
        }),
      })
 
      if (!response.ok) {
        const body = await response.text().catch(() => '')
        const hint = explainEmailJsError(response.status, body)
        console.error(
          `[Contact form] EmailJS rejected the message (status ${response.status}): ${body}\nLikely fix: ${hint}`,
        )
        setErrorMessage(
          import.meta.env.DEV
            ? `Dev note: ${hint}`
            : `Your message could not be sent. Please try again, or email me at ${EMAIL}.`,
        )
        setStatus('error')
        return
      }
 
      // Only here has EmailJS confirmed the email was accepted for sending
      setValues(emptyForm)
      setStatus('success')
    } catch (error) {
      const timedOut = error?.name === 'AbortError'
      console.error(
        timedOut
          ? '[Contact form] The request to EmailJS timed out.'
          : '[Contact form] Could not reach EmailJS (network error, ad blocker or blocked request):',
        error,
      )
      setErrorMessage(
        timedOut
          ? `Sending took too long. Please try again, or email me at ${EMAIL}.`
          : `Could not reach the message service. Check your connection and try again, or email me at ${EMAIL}.`,
      )
      setStatus('error')
    } finally {
      clearTimeout(timeoutId)
    }
  }
 
  const isLoading = status === 'loading'
 
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let’s connect about software or embedded opportunities.</h2>
      </div>
 
      <div className="contact-grid">
        <div className="contact-connect">
          <h3 className="contact-subheading">Connect with me</h3>
 
          <ul className="contact-links">
            <li>
              <a
                className="contact-link"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-icon">
                  <GitHubIcon />
                </span>
                <span className="contact-link-text">
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">
                    {GITHUB_URL.replace('https://', '')}
                  </span>
                </span>
              </a>
            </li>
 
            <li>
              <a
                className="contact-link"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-icon">
                  <LinkedInIcon />
                </span>
                <span className="contact-link-text">
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">
                    {LINKEDIN_URL.replace('https://www.', '')}
                  </span>
                </span>
              </a>
            </li>
 
            <li>
              <a className="contact-link" href={`mailto:${EMAIL}`}>
                <span className="contact-link-icon">
                  <MailIcon />
                </span>
                <span className="contact-link-text">
                  <span className="contact-link-label">Gmail</span>
                  <span className="contact-link-value">{EMAIL}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
 
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h3 className="contact-subheading">Recruiter quick contact</h3>
 
          <div className="contact-field-row">
            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                disabled={isLoading}
              />
              {errors.name && (
                <p className="contact-error" id="contact-name-error">
                  {errors.name}
                </p>
              )}
            </div>
 
            <div className="contact-field">
              <label htmlFor="contact-company">Company name</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={values.company}
                onChange={handleChange}
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? 'contact-company-error' : undefined}
                disabled={isLoading}
              />
              {errors.company && (
                <p className="contact-error" id="contact-company-error">
                  {errors.company}
                </p>
              )}
            </div>
          </div>
 
          <div className="contact-field-row">
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                disabled={isLoading}
              />
              {errors.email && (
                <p className="contact-error" id="contact-email-error">
                  {errors.email}
                </p>
              )}
            </div>
 
            <div className="contact-field">
              <label htmlFor="contact-purpose">Purpose of contact</label>
              <select
                id="contact-purpose"
                name="purpose"
                value={values.purpose}
                onChange={handleChange}
                aria-invalid={Boolean(errors.purpose)}
                aria-describedby={errors.purpose ? 'contact-purpose-error' : undefined}
                disabled={isLoading}
              >
                <option value="">Select a reason</option>
                {PURPOSES.map((purpose) => (
                  <option key={purpose} value={purpose}>
                    {purpose}
                  </option>
                ))}
              </select>
              {errors.purpose && (
                <p className="contact-error" id="contact-purpose-error">
                  {errors.purpose}
                </p>
              )}
            </div>
          </div>
 
          <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              disabled={isLoading}
            />
            {errors.message && (
              <p className="contact-error" id="contact-message-error">
                {errors.message}
              </p>
            )}
          </div>
 
          <button
            className="button button-primary contact-submit"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Sending...' : 'Send message'}
          </button>
 
          <div className="contact-status" aria-live="polite">
            {status === 'success' && (
              <p className="contact-success">
                Thank you! Your message has been sent. I’ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="contact-failure" role="alert">
                {errorMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </footer>
  )
}
 
export default Contact