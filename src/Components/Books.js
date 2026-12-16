import React from 'react';

const preorderUrl = '';

const bookFormats = [
  {
    name: 'Hardcover',
    image: 'images/Dark%20Scholars_Hardcover%203D.png',
    alt: 'Dark Scholars hardcover cover',
  },
  {
    name: 'Paperback',
    image: 'images/Dark%20Scholars_Paperback%203D.png',
    alt: 'Dark Scholars paperback cover',
  },
  {
    name: 'Ebook',
    image: 'images/Dark%20Scholars_Ebook%203D.png',
    alt: 'Dark Scholars ebook cover shown on a tablet',
  },
  {
    name: 'Audiobook',
    image: 'images/Dark%20Scholars_Audiobook%20Cover.jpg',
    alt: 'Dark Scholars audiobook cover',
    comingSoon: true,
  },
];

function Books() {
  return (
    <section className="author-page books-page">
      <div className="page-heading">
        <h1>Books</h1>
      </div>
      <article className="author-page-card book-showcase">
        <div className="book-layout">
          <div className="book-formats" aria-label="Dark Scholars book formats">
            {bookFormats.map((format) => (
              <figure className={`book-format${format.comingSoon ? ' book-format-coming-soon' : ''}`} key={format.name}>
                <div className="book-cover">
                  <img src={format.image} alt={format.alt} />
                  {format.comingSoon && <span className="book-format-overlay">Coming soon</span>}
                </div>
                <figcaption>{format.name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="book-copy">
            <div className="book-summary">
              <p className="book-eyebrow">The Dark Scholars Duology</p>
              <h2>Dark Scholars</h2>
              <p className="book-format-list">
                Available in hardcover, paperback, and ebook.
              </p>
            </div>
            <div className="book-details">
              <div className="book-blurb">
                <p className="book-blurb-lead">
                  Welcome to the ivy league of the dark sciences, where chemistry and magic are one and the same.
                </p>
                <p>
                  The Lockwood twins have learned how to transmute metals into gold and formulate magical elixirs that bestow elemental powers. But when an experiment on an elemental spirit goes horribly awry and Lillian Lockwood is caught dabbling in forbidden practices, they are cast out of their university of the dark sciences and branded as dangerous mavericks.
                </p>
                <p>
                  At a university across the sea, Lillian and her twin brother Adrian must find a way for her to conduct her alchemical experiments in secret and finish her thesis, while he is forced to fight for his life in arcane training against their mercenary peers.
                </p>
                <p>
                  To complete their educations, they’ll need to survive the series of elemental killings across campus and the fatal hazing rituals of a secret society, all while under the watchful eye of the brooding spirit-slayer, Zander, who is charged with keeping the Lockwoods out of trouble, even if it means ending their lives.
                </p>
              </div>
              {preorderUrl ? (
                <a className="preorder-link" href={preorderUrl} target="_blank" rel="noreferrer">
                  Pre-order Dark Scholars
                </a>
              ) : (
                <button
                  className="preorder-link preorder-link-pending"
                  type="button"
                  disabled
                >
                  Available for Pre-order December 21st
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

export default Books;
