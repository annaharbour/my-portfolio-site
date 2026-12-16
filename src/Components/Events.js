import React from 'react';

function Events() {
  return (
    <section className="author-page events-page">
      <div className="page-heading">
        <h1>Events</h1>
      </div>
      <div className="author-page-card events-announcement">
        <span className="author-page-icon" aria-hidden="true">✦</span>
        <h2>Dark Scholars Release Day</h2>
        <p className="event-date">
          Spring Equinox · <time dateTime="2027-03-20">March 20, 2027</time>
        </p>
        <p className="event-description">
          More details coming soon.
        </p>
      </div>
    </section>
  );
}

export default Events;
