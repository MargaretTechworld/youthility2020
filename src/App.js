import { useEffect, useState } from 'react';
import { REGIONAL_FORMS, isConfiguredFormUrl } from './regionForms';
import './App.css';

const PRIVACY_POLICY_URL = '#privacy';
const youthQuotes = [
  'Your story is part of Sierra Leone’s future.',
  'Big dreams need room to grow. Your voice helps make that room.',
  'Skills are everywhere. Opportunity should be too.',
  'We are more than a number: we are ideas, energy and possibility.',
];

const regions = [
  { id: 'northern', name: 'Northern Region', districts: 'Bombali, Falaba, Koinadugu and Tonkolili', description: 'From Makeni to the northern districts, share your story and goals.', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=960&q=85', alt: 'Young people gathered together outdoors' },
  { id: 'north-west', name: 'North-West Region', districts: 'Kambia, Karene and Port Loko', description: 'Help build a clearer picture of youth life across the north-west.', image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=960&q=85', alt: 'Students learning together in a classroom' },
  { id: 'eastern', name: 'Eastern Region', districts: 'Kailahun, Kenema and Kono', description: 'Tell us about your education, skills and aspirations in the east.', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=960&q=85', alt: 'University-age students walking across campus' },
  { id: 'southern', name: 'Southern Region', districts: 'Bo, Bonthe, Moyamba and Pujehun', description: 'Make your experience part of the youth picture in the south.', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=960&q=85', alt: 'A diverse group of young people sharing a conversation' },
  { id: 'western-area', name: 'Western Area', districts: 'Western Area Urban and Western Area Rural', description: 'Register from Western Area Urban or Western Area Rural.', image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=960&q=85', alt: 'Community members taking part in a group activity' },
];

function RegistrationDialog({ region, onClose }) {
  const [consented, setConsented] = useState(false);
  const formUrl = REGIONAL_FORMS[region.id];
  const formReady = isConfiguredFormUrl(formUrl);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="registration-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close registration details">×</button>
        <p className="eyebrow">REGISTRATION</p>
        <h2 id="dialog-title">{region.name}</h2>
        <p className="dialog-districts">Districts: {region.districts}</p>
        <div className="dialog-rule" />
        <h3>Your information</h3>
        <p className="dialog-copy">The regional form follows one shared structure covering personal and location details, education, employment, skills, languages, interests and optional aspirations. Please provide only information relevant to youth research and development.</p>
        <label className="consent-check">
          <input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} />
          <span>I have read the <a href={PRIVACY_POLICY_URL} onClick={onClose}>privacy notice</a> and consent to my information being used for research, demographic understanding and youth development purposes.</span>
        </label>
        <div className="dialog-action">
          {formReady ? (
            <a className={`button button-primary ${!consented ? 'is-disabled' : ''}`} href={consented ? formUrl : undefined} target="_blank" rel="noreferrer" aria-disabled={!consented}>
              Continue to registration <span aria-hidden="true">↗</span>
            </a>
          ) : <button className="button button-primary" type="button" disabled>Registration form coming soon</button>}
        </div>
        {!formReady && <p className="setup-note">The {region.name} Google Form link has not been added yet.</p>}
        <p className="minor-note">Participants under 18 should register only after an approved parent or guardian consent process is in place.</p>
      </section>
    </div>
  );
}

function App() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [contactSent, setContactSent] = useState(false);
  const [activeQuote, setActiveQuote] = useState(0);
  const [quoteRotationPaused, setQuoteRotationPaused] = useState(false);

  useEffect(() => {
    if (quoteRotationPaused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const quoteTimer = window.setInterval(() => {
      setActiveQuote((current) => (current + 1) % youthQuotes.length);
    }, 7000);

    return () => window.clearInterval(quoteTimer);
  }, [activeQuote, quoteRotationPaused]);

  function changeQuote(direction) {
    setActiveQuote((current) => (current + direction + youthQuotes.length) % youthQuotes.length);
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    setContactSent(true);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Youthility 2020 home"><span className="brand-mark" aria-hidden="true">Y</span><span className="brand-name">Youthility <strong>2020</strong></span></a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#founder">Founder</a><a href="#regions">Regions</a><a href="#contact">Contact</a><a href="#privacy">Privacy</a><a className="header-action" href="#regions">Register <span aria-hidden="true">↘</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> SIERRA LEONE · YOUTH RESEARCH</p>
            <h1 id="page-title">Youthility 2020 <span>Youth Registration Portal</span></h1>
            <p className="hero-intro">Welcome to the Youthility 2020 Youth Registration Portal. We are collecting information about young people across Sierra Leone to support research, understand youth backgrounds, skills, educational levels, employment status and aspirations.</p>
            <p className="hero-instruction">Please select the region in which you currently reside and complete the registration form. Ensure that the information you provide is accurate.</p>
            <a className="button button-light" href="#regions">Choose your region <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="hero-image">
            <img src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1400&q=90" alt="Young people in a community learning setting" />
            <figcaption><span className="caption-dot" /> A voice for every young Sierra Leonean </figcaption>
          </figure>
          {/* <div className="hero-footer"><span>01 / 05 REGIONS</span><span>SIERRA LEONE</span></div> */}
        </section>

        <section className="about-section content-width" id="about" aria-labelledby="about-title">
          <div className="about-heading">
            <p className="eyebrow">ABOUT YOUTHILITY 2020</p>
            <h2 id="about-title">About Youthility 2020</h2>
            <p className="about-manifesto">Young people deserve to be seen in the data that shapes their future.</p>
          </div>
          <div className="about-detail">
            <p>Youthility 2020 is building a clearer picture of young people across Sierra Leone: where they live, what they learn, the skills they bring, the work they do and the opportunities they want.</p>
            <p>This initiative gathers consistent, research-relevant information to support demographic understanding and youth development. The registration forms are organized by region and use a shared question structure.</p>
            <a className="text-link" href="#regions">Explore regional registration <span aria-hidden="true">↘</span></a>
          </div>
          <div className="about-pillars" aria-label="Our focus areas">
            <article><span>01</span><h3>Understand</h3><p>Build a stronger picture of youth backgrounds and experiences.</p></article>
            <article><span>02</span><h3>Recognize</h3><p>Make education, employment and skills more visible.</p></article>
            <article><span>03</span><h3>Support</h3><p>Inform research and youth development priorities.</p></article>
          </div>
        </section>

        <section className="founder-section" id="founder" aria-labelledby="founder-title">
          <div className="content-width founder-inner">
            <div className="founder-portrait">
              <img src="https://nafra.gov.sl/wp-content/uploads/2026/02/WhatsApp_Image_2026-02-27_at_2.16.30_PM-removebg-preview-400x473.png" alt="Sample portrait for the founder profile" />
              <span>FOUNDER</span>
            </div>
            <div className="founder-copy">
              <p className="eyebrow">THE FOUNDER</p>
              <h2 id="founder-title">Dr. Andrew Bamusa Koroma</h2>
              <p className="founder-bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit. As the founder of Youthility 2020, this profile is a space to share the personal story, experience and commitment behind the initiative.</p>
              <p className="founder-profile-note">Sample profile content. Replace the name, portrait and biography with approved founder details.</p>
            </div>
            <span className="founder-index">OUR STORY · SIERRA LEONE</span>
          </div>
        </section>

        <section className="regions-section content-width" id="regions" aria-labelledby="regions-title">
          <div className="section-heading"><div><p className="eyebrow">YOUR STORY STARTS HERE</p><h2 id="regions-title">Choose your region</h2></div><p>Select the area where you currently live. Each region uses the same registration questions.</p></div>
          <div className="region-grid">
            {regions.map((region, index) => (
              <article className={`region-card ${index === 4 ? 'region-card-last' : ''}`} key={region.id}>
                <div className="region-photo"><img src={region.image} alt={region.alt} loading="lazy" /><span className="region-number">0{index + 1}</span></div>
                <div className="region-card-body"><p className="region-districts">{region.districts}</p><h3>{region.name}</h3><p className="region-description">{region.description}</p><button className="region-register" type="button" onClick={() => setSelectedRegion(region)}>Register now <span aria-hidden="true">↗</span></button></div>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-section" aria-label="Youthility words to grow by">
          <div className="quote-inner content-width">
            <p className="eyebrow">WORDS TO GROW BY <span /> YOUTHILITY 2020</p>
            <div className="quote-stage" aria-live="polite" aria-atomic="true" key={activeQuote}>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>{youthQuotes[activeQuote]}</blockquote>
            </div>
            <div className="quote-footer">
              <span className="quote-attribution">A thought for the next generation</span>
              <div className="quote-controls">
                <span className="quote-count">0{activeQuote + 1} <i /> 0{youthQuotes.length}</span>
                <button type="button" onClick={() => changeQuote(-1)} aria-label="Previous quote" title="Previous quote">←</button>
                <button type="button" onClick={() => setQuoteRotationPaused((paused) => !paused)} aria-label={quoteRotationPaused ? 'Resume quote rotation' : 'Pause quote rotation'} title={quoteRotationPaused ? 'Resume quote rotation' : 'Pause quote rotation'}>{quoteRotationPaused ? '▶' : 'Ⅱ'}</button>
                <button type="button" onClick={() => changeQuote(1)} aria-label="Next quote" title="Next quote">→</button>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section content-width" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2 id="contact-title">Contact Youthility 2020</h2>
            <p>Have a question about the initiative or regional registration? Send us a message using the form.</p>
            <p className="contact-demo-note">This demo form does not send or store messages yet.</p>
          </div>
          <form className="contact-form" aria-labelledby="contact-title" onSubmit={handleContactSubmit}>
            <div className="contact-fields">
              <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              <label className="contact-subject">What is this about?
                <select name="subject" defaultValue="registration">
                  <option value="registration">Registration support</option>
                  <option value="initiative">About the initiative</option>
                  <option value="partnership">Partnership enquiry</option>
                  <option value="other">Something else</option>
                </select>
              </label>
              <label className="contact-message">Message<textarea name="message" rows="5" placeholder="How can we help?" required /></label>
            </div>
            <button className="button button-primary contact-submit" type="submit">Send message <span aria-hidden="true">↗</span></button>
            <p className="contact-feedback" role="status" aria-live="polite">{contactSent ? 'Thanks for your message. This demo has not sent it to an inbox; connect a contact service before launch.' : ''}</p>
          </form>
        </section>

        <section className="privacy-section content-width" id="privacy" aria-labelledby="privacy-title">
          <div className="privacy-symbol" aria-hidden="true">◎</div>
          <div className="privacy-copy"><p className="eyebrow">YOUR INFORMATION, USED WITH PURPOSE</p><h2 id="privacy-title">Privacy &amp; consent</h2><p>Information submitted through the regional forms will support research, demographic understanding and youth development, as described in the Youthility 2020 privacy notice. A linked Google Sheet will be used to manage responses.</p><a className="privacy-link" href={PRIVACY_POLICY_URL}>Privacy policy <span aria-hidden="true">↗</span></a></div>
          <p className="privacy-launch-note">Before launch, replace the privacy policy placeholder and confirm safeguarding and guardian consent arrangements for anyone under 18.</p>
        </section>
      </main>

      <footer className="site-footer"><div className="content-width footer-inner"><a className="brand brand-footer" href="#top"><span className="brand-mark" aria-hidden="true">Y</span><span className="brand-name">Youthility <strong>2020</strong></span></a><nav className="footer-nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#founder">Founder</a><a href="#contact">Contact</a><a href="#privacy">Privacy</a></nav><p>Building a better understanding of young people in Sierra Leone.</p><span>© Youthility 2020</span></div></footer>
      {selectedRegion && <RegistrationDialog region={selectedRegion} onClose={() => setSelectedRegion(null)} />}
    </div>
  );
}

export default App;