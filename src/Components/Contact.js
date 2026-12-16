import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_7r0fd8k';
const EMAILJS_TEMPLATE_ID = 'template_7lqw69s';
const EMAILJS_PUBLIC_KEY = 'YfImsMaSNcOCUzxh1';

function Contact() {
  const [formType, setFormType] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmissionStatus('Sending your message…');

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const isEventInquiry = formType === 'event';
    const labels = {
      organization: 'Organization or event',
      event_type: 'Event type',
      event_date: 'Event date',
      location: isEventInquiry ? 'Location or online format' : 'Country or region',
      expected_audience: 'Expected audience',
      preferred_format: 'Preferred book format',
      review_platform: 'Review platform',
      instagram: 'Instagram account',
      tiktok: 'TikTok account',
      favorite_genres: 'Favorite genres',
      why_join: 'Why you would like to join',
      message: 'Additional details',
    };
    const details = Array.from(formData.entries())
      .filter(([name, value]) => name !== 'name' && name !== 'email' && String(value).trim())
      .map(([name, value]) => `${labels[name] || name}: ${value}`)
      .join('\n');

    const emailPayload = {
      from_name: formData.get('name'),
      to_name: 'Anna Harbour',
      reply_to: formData.get('email'),
      message: `${isEventInquiry ? 'Event inquiry' : 'ARC reader application'}\n\n${details}`,
    };

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailPayload, EMAILJS_PUBLIC_KEY);
      setSubmissionStatus('Thank you! Your message has been sent.');
      formElement.reset();
    } catch (error) {
      setSubmissionStatus('Your message could not be sent. Please try again later.');
    }
  };

  const selectForm = (type) => {
    setFormType(type);
    setSubmissionStatus('');
  };

  return (
    <section className="author-page contact-page">
      <div className="page-heading">
        <h1>Contact</h1>
      </div>
      <p className="contact-intro">Choose the form that best fits your message.</p>

      <div className="contact-options" aria-label="Choose a contact form">
        <button
          className={`contact-option ${formType === 'event' ? 'selected' : ''}`}
          type="button"
          aria-pressed={formType === 'event'}
          onClick={() => selectForm('event')}
        >
          <span className="contact-option-icon" aria-hidden="true">✦</span>
          <span className="contact-option-title">Event inquiries</span>
          <span>Readings, signings, interviews, and other appearances.</span>
        </button>
        <button
          className={`contact-option ${formType === 'arc' ? 'selected' : ''}`}
          type="button"
          aria-pressed={formType === 'arc'}
          onClick={() => selectForm('arc')}
        >
          <span className="contact-option-icon" aria-hidden="true">✦</span>
          <span className="contact-option-title">Join the ARC list</span>
          <span>Share a little about yourself as an advance reader.</span>
        </button>
      </div>

      {formType && (
        <div className="contact-form author-page-card">
          <h2>{formType === 'event' ? 'Event inquiry' : 'Advance reader application'}</h2>
          <p className="required-note"><span aria-hidden="true">*</span> Required fields</p>
          <form onSubmit={onSubmit}>
            <label className="contact-field">
              <span className="contact-field-label">Your name <span className="required-marker" aria-hidden="true">*</span></span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label className="contact-field">
              <span className="contact-field-label">Email address <span className="required-marker" aria-hidden="true">*</span></span>
              <input name="email" type="email" autoComplete="email" required />
            </label>

            {formType === 'event' ? (
              <>
                <label className="contact-field">
                  <span className="contact-field-label">Organization or event name</span>
                  <input name="organization" type="text" />
                </label>
                <label className="contact-field">
                  <span className="contact-field-label">Type of event</span>
                  <select name="event_type" defaultValue="">
                    <option value="" disabled>Select an event type</option>
                    <option>Reading or signing</option>
                    <option>Book fair</option>
                    <option>Book club</option>
                    <option>School or library visit</option>
                    <option>Interview or podcast</option>
                    <option>Other</option>
                  </select>
                </label>
                <div className="contact-field-row">
                  <label className="contact-field">
                    <span className="contact-field-label">Event date</span>
                    <input name="event_date" type="date" />
                  </label>
                  <label className="contact-field">
                    <span className="contact-field-label">Location or online format</span>
                    <input name="location" type="text" />
                  </label>
                </div>
                <label className="contact-field">
                  <span className="contact-field-label">Expected audience</span>
                  <input name="expected_audience" type="text" />
                </label>
                <label className="contact-field">
                  <span className="contact-field-label">Event details <span className="required-marker" aria-hidden="true">*</span></span>
                  <textarea name="message" rows="5" required />
                </label>
              </>
            ) : (
              <>
                <label className="contact-field">
                  <span className="contact-field-label">Country or region <span className="required-marker" aria-hidden="true">*</span></span>
                  <input name="location" type="text" autoComplete="country-name" required />
                </label>
                <label className="contact-field">
                  <span className="contact-field-label">Preferred book format <span className="required-marker" aria-hidden="true">*</span></span>
                  <select name="preferred_format" defaultValue="" required>
                    <option value="" disabled>Select a format</option>
                    <option>Print</option>
                    <option>Ebook</option>
                    <option>Either</option>
                  </select>
                </label>
                <label className="contact-field">
                  <span className="contact-field-label">Where do you usually post reviews? <span className="required-marker" aria-hidden="true">*</span></span>
                  <input name="review_platform" type="text" placeholder="For example, Goodreads or your blog" required />
                </label>
                <div className="contact-field-row">
                  <label className="contact-field">
                    <span className="contact-field-label">Instagram account (optional)</span>
                    <input name="instagram" type="text" placeholder="@username or profile link" />
                  </label>
                  <label className="contact-field">
                    <span className="contact-field-label">TikTok account (optional)</span>
                    <input name="tiktok" type="text" placeholder="@username or profile link" />
                  </label>
                </div>
                <label className="contact-field">
                  <span className="contact-field-label">What genres do you enjoy reading? <span className="required-marker" aria-hidden="true">*</span></span>
                  <input name="favorite_genres" type="text" required />
                </label>
                <label className="contact-field contact-field-reader-note">
                  <span className="contact-field-label">What would you like Anna to know about you as a reader?</span>
                  <textarea name="why_join" rows="4" />
                </label>
              </>
            )}

            <button className="contact-submit" type="submit">Send {formType === 'event' ? 'inquiry' : 'application'}</button>
            <p className="form-status" role="status" aria-live="polite">{submissionStatus}</p>
          </form>
        </div>
      )}
    </section>
  );
}

export default Contact;