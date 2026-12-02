import { useState } from "react";
import emailjs from "@emailjs/browser";
import { emailjsConfig } from "../data/portfolioData";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ profile }) {
  const recipient = profile.email || "er.sulekha1995@gmail.com";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEmailjsConfig = Boolean(
    emailjsConfig.serviceId &&
      emailjsConfig.templateId &&
      emailjsConfig.publicKey
  );

  const validate = (values) => {
    const nextErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (name.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 5) {
      nextErrors.message = "Please enter a message (at least 5 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const buildGmailHref = (details) => {
    const subjectText =
      details?.subject || `Portfolio Inquiry for ${profile.name}`;
    const bodyText = details
      ? `Name: ${details.name}\nEmail: ${details.email}\n\nMessage:\n${details.message}`
      : "";
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipient
    )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(
      bodyText
    )}`;
  };

  const copyToClipboard = async (text, onSuccess) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      onSuccess();
    } catch {
      // Clipboard blocked in restricted contexts; Gmail/mailto fallbacks remain available
    }
  };

  const handleCopyEmail = () => {
    copyToClipboard(recipient, () => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    });
  };

  const sendViaFormSubmit = async (cleanDetails) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleanDetails.name,
          email: cleanDetails.email,
          _replyto: cleanDetails.email,
          subject: cleanDetails.subject,
          _subject: cleanDetails.subject,
          message: cleanDetails.message,
          _template: "table",
          _captcha: "false",
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      const isSuccess =
        response.ok && (data.success === "true" || data.success === true);

      if (isSuccess) {
        return { ok: true };
      }

      return {
        ok: false,
        message:
          String(data.message || "") ||
          `Unable to send message right now. Please try again or email ${recipient} directly.`,
      };
    } catch {
      clearTimeout(timeoutId);
      return {
        ok: false,
        message: `Unable to send message right now. Please try again or email ${recipient} directly.`,
      };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = document.getElementById(`contact-${firstErrorField}`);
      if (el) el.focus();
      return;
    }

    const cleanDetails = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject:
        formData.subject.trim() || `Portfolio Contact from ${formData.name.trim()}`,
      message: formData.message.trim(),
    };

    setStatus("submitting");
    setStatusMessage("");
    setSubmittedData(cleanDetails);

    if (hasEmailjsConfig) {
      try {
        await emailjs.send(
          emailjsConfig.serviceId,
          emailjsConfig.templateId,
          {
            from_name: cleanDetails.name,
            from_email: cleanDetails.email,
            reply_to: cleanDetails.email,
            subject: cleanDetails.subject,
            message: cleanDetails.message,
            to_name: profile.name,
            to_email: recipient,
          },
          { publicKey: emailjsConfig.publicKey }
        );

        setStatus("success");
        setStatusMessage(`Your email has been sent to ${recipient}.`);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        return;
      } catch (err) {
        const errText =
          (err && (err.text || err.message)) ||
          `Unable to send message right now. Please try again or email ${recipient} directly.`;
        setStatus("error");
        setStatusMessage(errText);
        return;
      }
    }

    const fallbackResult = await sendViaFormSubmit(cleanDetails);
    if (fallbackResult.ok) {
      setStatus("success");
      setStatusMessage(`Your email has been sent to ${recipient}.`);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } else {
      setStatus("error");
      setStatusMessage(fallbackResult.message);
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setStatusMessage("");
    setSubmittedData(null);
    setErrors({});
  };

  return (
    <section className="section bg-dark-2" id="contact">
      <div className="container">
        {/* Section Heading */}
        <div className="about-main-heading">
          <span className="about-bg-text" aria-hidden="true">CONTACT</span>
          <h2 className="about-heading">
            Get In Touch
            <span className="heading-separator-line"></span>
          </h2>
        </div>

        <div className="contact-grid">
          {/* Contact Information Column */}
          <div className="contact-info-col">
            <h3 className="contact-col-title">Let&apos;s Connect</h3>
            <p className="contact-col-desc">
              I am open to front-end development opportunities, website projects,
              and collaborative engineering roles. Reach out via email, phone, or the message form.
            </p>

            <div className="contact-info-card">
              {/* Email */}
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="bx bx-envelope" aria-hidden="true"></i>
                </div>
                <div>
                  <span className="contact-label">Email Address</span>
                  <a
                    href={`mailto:${recipient}`}
                    className="contact-value-link"
                  >
                    {recipient}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="bx bx-map" aria-hidden="true"></i>
                </div>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{profile.location}</span>
                </div>
              </div>

              {/* Current Organization */}
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="bx bx-buildings" aria-hidden="true"></i>
                </div>
                <div>
                  <span className="contact-label">Current Company</span>
                  <span className="contact-value">{profile.company}</span>
                </div>
              </div>
            </div>

            {/* Direct Action Links */}
            <div className="contact-direct-actions">
              <a
                href={buildGmailHref(null)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <i className="bx bx-mail-send" aria-hidden="true"></i> Send via Gmail
              </a>
              <button
                type="button"
                className="btn btn-secondary-hero"
                onClick={handleCopyEmail}
              >
                <i
                  className={`bx ${copiedEmail ? "bx-check" : "bx-copy"}`}
                  aria-hidden="true"
                ></i>{" "}
                {copiedEmail ? "Email Copied!" : "Copy Email"}
              </button>
              <a
                href={`tel:${profile.phoneRaw}`}
                className="btn btn-secondary-hero"
              >
                <i className="bx bx-phone-call" aria-hidden="true"></i> Call Me
              </a>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="contact-form-col">
            {status === "success" && submittedData ? (
              <div className="contact-status-card contact-status-success" role="status" aria-live="polite">
                <div className="contact-status-header">
                  <i className="bx bx-check-circle" aria-hidden="true"></i>
                  <div>
                    <h3>Email Sent Successfully</h3>
                    <p>{statusMessage}</p>
                  </div>
                </div>

                <div className="contact-captured-box">
                  <div className="contact-captured-row">
                    <span>Name:</span>
                    <strong>{submittedData.name}</strong>
                  </div>
                  <div className="contact-captured-row">
                    <span>Email:</span>
                    <strong>{submittedData.email}</strong>
                  </div>
                  <div className="contact-captured-row">
                    <span>Subject:</span>
                    <strong>{submittedData.subject}</strong>
                  </div>
                  <div className="contact-captured-row contact-captured-msg">
                    <span>Message:</span>
                    <p>{submittedData.message}</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleReset}
                >
                  <i className="bx bx-plus" aria-hidden="true"></i> Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      disabled={status === "submitting"}
                      required
                    />
                    {errors.name && (
                      <span id="contact-name-error" className="form-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Your Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      disabled={status === "submitting"}
                      required
                    />
                    {errors.email && (
                      <span id="contact-email-error" className="form-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                    disabled={status === "submitting"}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    disabled={status === "submitting"}
                    required
                  />
                  {errors.message && (
                    <span id="contact-message-error" className="form-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {status === "error" && statusMessage && (
                  <p className="form-error" role="alert">
                    {statusMessage}
                  </p>
                )}

                <div className="contact-submit-row">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === "submitting"}
                  >
                    <i
                      className={`bx ${
                        status === "submitting" ? "bx-loader-alt bx-spin" : "bx-send"
                      }`}
                      aria-hidden="true"
                    ></i>{" "}
                    {status === "submitting" ? "Sending Email..." : "Send Email"}
                  </button>
                  <p className="contact-form-note">
                    Messages are sent directly to {recipient}.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
