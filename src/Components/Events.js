import React from 'react';
import { Link } from 'react-router-dom';

function Events() {
  return (
    <section className="author-page events-page">
      <div className="page-heading">
        <h1>Events</h1>
      </div>
      <div className="author-page-card events-announcement">
        <span className="author-page-icon" aria-hidden="true">✦</span>
        <h2>No upcoming events announced</h2>
        <p>Check back for readings, signings, and other author events.</p>
        <Link className="author-page-link" to="/contact">Invite Anna to an event</Link>
      </div>
    </section>
  );
}

export default Events;
