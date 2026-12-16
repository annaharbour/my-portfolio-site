import Links from './Links';

function About() {
  return (
    <section className="about author-about">
      <img src="/images/Optimized-redshirt.jpg" className="pic" alt="Anna Harbour outdoors" />
      <div className="bio">
        {/* <p className="author-kicker">Meet the author</p> */}
        <h1 className="bio-heading">Anna Harbour</h1>
        <p>
         Anna Harbour writes dark fantasy and sci-fi novels with clever protagonists and scorching hot romantic interests. In her youth, Anna was awarded a trophy inscribed with the dubious moniker “most likely to fall for a fictional character” and now finds great satisfaction creating worlds to fill with characters she hopes others will fall in love with. So far, the closest thing she’s found to magic in the real world is yoga. She lives in North Carolina and loves both the mountains and the sea. When she’s not at her keyboard writing or coding, she runs and hikes long distances while having conversations in her mind.
        </p>
        <Links className="author-social-links" />
      </div>
    </section>
  );
}

export default About;
