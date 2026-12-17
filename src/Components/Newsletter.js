import React, { useState } from 'react';

function Newsletter() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus('Submitting your subscription…');

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    try {
      const response = await fetch('/.netlify/functions/kit-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.get('email') }),
      });

      if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('The signup service is unavailable in this local preview. Deploy to Netlify or run the site with Netlify Dev to test signups.');
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Your subscription could not be completed. Please try again later.');
      }

      setSubmissionStatus('Thank you for subscribing! Check your inbox if an email confirmation is required.');
      formElement.reset();
    } catch (error) {
      setSubmissionStatus(error.message || 'Your subscription could not be completed. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="author-page contact-page newsletter-page">
      <div className="page-heading">
        <h1>Newsletter</h1>
      </div>
      <div className="contact-form author-page-card">
        <h2>Letters from Anna</h2>
        <p className="newsletter-intro">
          Sign up for news and updates about my books. You can unsubscribe at any time.
        </p>
        <form onSubmit={onSubmit}>
          <label className="contact-field">
            <span className="contact-field-label">Email address <span className="required-marker" aria-hidden="true">*</span></span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="newsletter-consent">
            <input name="consent" type="checkbox" required />
            <span>I agree to receive email updates from Anna Harbour.</span>
          </label>
          <button className="contact-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Joining…' : 'Join the newsletter'}
          </button>
          <p className="form-status" role="status" aria-live="polite">{submissionStatus}</p>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
