import { useEffect, useState } from 'react';
import { REGIONAL_FORMS, isConfiguredFormUrl } from './regionForms';
import './App.css';

const youthQuotes = [
  'A regional picture of agricultural graduates starts with each graduate’s experience.',
  'Understanding employment status can help research identify where support may be needed.',
  'Research may inform future opportunities, but it cannot promise a job or assistance.',
  'Local responses can help build a clearer national picture.',
];

const regions = [
  { id: 'northern', name: 'Northern Region', districts: 'Bombali, Falaba, Koinadugu and Tonkolili', description: 'For agricultural graduates currently living in the Northern Region.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDwc8Lt48llz0JOXEE8VhJkOwxT0UrGxYGfS3W0dFkEvwBHNNp8jbwD4U&s=10', alt: 'Young people gathered together outdoors' },
  { id: 'north-west', name: 'North-West Region', districts: 'Kambia, Karene and Port Loko', description: 'For agricultural graduates currently living in the North-West Region.', image: 'https://forumnews-sl.com/wp-content/uploads/2024/02/EBK-U-1.jpg', alt: 'Students learning together in a classroom' },
  { id: 'eastern', name: 'Eastern Region', districts: 'Kailahun, Kenema and Kono', description: 'For agricultural graduates currently living in the Eastern Region.', image: 'https://media.sierraloaded.sl/wp-content/uploads/2024/07/ETU-SL.jpg', alt: 'University-age students walking across campus' },
  { id: 'southern', name: 'Southern Region', districts: 'Bo, Bonthe, Moyamba and Pujehun', description: 'For agricultural graduates currently living in the Southern Region.', image: 'https://sierraloaded.sl/wp-content/uploads/2025/09/Njala-University.jpg', alt: 'A diverse group of young people sharing a conversation' },
  { id: 'western-area', name: 'Western Area', districts: 'Western Area Urban and Western Area Rural', description: 'For agricultural graduates currently living in Western Area.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdfJRwn4IQceUdOir8e-UWNtUz-KCMBmkRkj5vLtBpdrhlaDc9dg39sYs&s=10', alt: 'Community members taking part in a group activity' },
];

const heroSlides = [
  {
    image: 'https://world.physio/sites/default/files/styles/max_1300x1300/public/2023-12/Picture6.jpg?itok=zPekVxRV',
    alt: 'Young people in a community learning setting',
    caption: 'Young people in a community learning setting',
  },
  {
    image: 'https://t3.ftcdn.net/jpg/08/23/48/92/360_F_823489262_onPGneSlusimWkc7yWWUZIBb271JyVs7.jpg',
    alt: 'Young people in a community learning setting',
    caption: 'Young people in a community learning setting',
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-HnvXyULfXIzHzktBVJlSwhCamZ1K85S2tP-lO1l29w&s=10',
    alt: 'Young people in a community learning setting',
    caption: 'Young people in a community learning setting',
  }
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
        <p className="eyebrow">AGRICULTURAL GRADUATE SURVEY</p>
        <h2 id="dialog-title">{region.name}</h2>
        <p className="dialog-districts">Districts: {region.districts}</p>
        <div className="dialog-rule" />
        <h3>About the survey</h3>
        <p className="dialog-copy">The survey is intended to collect information from agricultural graduates about their current region of residence, agricultural education, employment status, skills and work experience. Responses will support research into graduate employment by region and across Sierra Leone. Findings may help identify where opportunities or support could be explored, but participation does not guarantee a job or assistance.</p>
        <label className="consent-check">
          <input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} />
          <span>I understand that taking part is voluntary, that the survey does not guarantee employment or other support, and that I should review the Google Form’s privacy notice before submitting.</span>
        </label>
        <div className="dialog-action">
          {formReady ? (
            <a className={`button button-primary ${!consented ? 'is-disabled' : ''}`} href={consented ? formUrl : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!consented}>
              Open regional Google Form <span className="external-tab-note">Opens in a new tab <span aria-hidden="true">↗</span></span>
            </a>
          ) : <button className="button button-primary" type="button" disabled>Google Form link coming soon</button>}
        </div>
        {!formReady && <p className="setup-note">The Google Form for {region.name} has not been linked yet.</p>}
        <p className="minor-note">Before submitting, read the privacy information provided with the Google Form to understand how your responses will be used and managed.</p>
      </section>
    </div>
  );
}

function App() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroRotationPaused, setHeroRotationPaused] = useState(false);
  const [activeQuote, setActiveQuote] = useState(0);
  const [quoteRotationPaused, setQuoteRotationPaused] = useState(false);

  useEffect(() => {
    if (heroRotationPaused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const heroTimer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(heroTimer);
  }, [activeHeroSlide, heroRotationPaused]);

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

  function changeHeroSlide(direction) {
    setActiveHeroSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  }

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Youthility 2020 home"><span className="brand-mark" aria-hidden="true">Y</span><span className="brand-name">Youthility <strong>2020</strong></span></a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#founder">Founder</a><a href="#regions">Regions</a><a href="#participate">How to take part</a><a href="#privacy">Data use</a><a className="header-action" href="#regions">Register <span aria-hidden="true">↘</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> SIERRA LEONE · AGRICULTURE GRADUATE RESEARCH</p>
            <h1 id="page-title">Why are our <span>Youth Agriculturist not in farming or related Enterprise ?</span></h1>
            <p className="hero-intro">We are gathering information from agricultural graduates in Sierra Leone. Responses can help show the employment status of participating graduates by region and build a wider national picture.</p>
            <p className="hero-instruction">Choose the region where you currently live. Responses will support research and may inform possible opportunities or support, but do not guarantee a job or assistance.</p>
            <a className="button button-light" href="#regions">Choose your region <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="hero-image" role="region" aria-roledescription="carousel" aria-label="Images related to agricultural graduate research">
            <div className="hero-slides">
              <div className="hero-slide-track" style={{ transform: `translateX(-${activeHeroSlide * 100}%)` }}>
                {heroSlides.map((slide, index) => (
                  <div className="hero-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${heroSlides.length}`} aria-hidden={index !== activeHeroSlide} key={slide.image}>
                    <img src={slide.image} alt={slide.alt} />
                  </div>
                ))}
              </div>
            </div>
            <figcaption><span className="caption-dot" /> {heroSlides[activeHeroSlide].caption}</figcaption>
            <div className="hero-carousel-controls">
              <div className="hero-slide-indicators" aria-label="Choose an image">
                {heroSlides.map((slide, index) => (
                  <button className={`hero-slide-indicator ${index === activeHeroSlide ? 'is-active' : ''}`} type="button" aria-label={`Show image ${index + 1}: ${slide.caption}`} aria-pressed={index === activeHeroSlide} onClick={() => setActiveHeroSlide(index)} key={slide.image} />
                ))}
              </div>
              <div className="hero-carousel-actions">
                <button type="button" onClick={() => changeHeroSlide(-1)} aria-label="Previous image" title="Previous image">←</button>
                {!prefersReducedMotion && (
                  <button type="button" onClick={() => setHeroRotationPaused((paused) => !paused)} aria-label={heroRotationPaused ? 'Resume image rotation' : 'Pause image rotation'} title={heroRotationPaused ? 'Resume image rotation' : 'Pause image rotation'}>{heroRotationPaused ? '▶' : 'Ⅱ'}</button>
                )}
                <button type="button" onClick={() => changeHeroSlide(1)} aria-label="Next image" title="Next image">→</button>
              </div>
            </div>
          </figure>
          {/* <div className="hero-footer"><span>01 / 05 REGIONS</span><span>SIERRA LEONE</span></div> */}
        </section>

        <section className="about-section content-width" id="about" aria-labelledby="about-title">
          <div className="about-heading">
            <p className="eyebrow">ABOUT THE SURVEY</p>
            <h2 id="about-title">Agricultural graduate employment research</h2>
            <p className="about-manifesto">A clearer regional picture can show where attention may be needed.</p>
          </div>
          <div className="about-detail">
            <p>Youthility 2020 aims to understand how many participating agricultural graduates are employed, unemployed or seeking work, and how their experiences differ by current region of residence.</p>
            <p>The findings describe people who respond; they should not be treated as a count of every agricultural graduate in Sierra Leone unless the research method supports that conclusion. This is not a job placement service, and participation does not guarantee employment, funding or other assistance.</p>
            <a className="text-link" href="#regions">Find your regional survey <span aria-hidden="true">↘</span></a>
          </div>
          <div className="about-pillars" aria-label="Our focus areas">
            <article><span>01</span><h3>Map employment</h3><p>Understand agricultural graduates’ job status by current region of residence.</p></article>
            <article><span>02</span><h3>Understand skills</h3><p>Learn about graduates’ education, experience and career interests.</p></article>
            <article><span>03</span><h3>Inform research</h3><p>Help identify regional needs and areas where support could be explored.</p></article>
          </div>
        </section>

        <section className="founder-section" id="founder" aria-labelledby="founder-title">
          <div className="content-width founder-inner">
            <div className="founder-portrait">
              <img src="https://nafra.gov.sl/wp-content/uploads/2026/02/WhatsApp_Image_2026-02-27_at_2.16.30_PM-removebg-preview-400x473.png" alt="Portrait of Youthility 2020 founder Dr. Andrew Bamusa Koroma" />
              <span>FOUNDER</span>
            </div>
            <div className="founder-copy">
              <p className="eyebrow">THE FOUNDER</p>
              <h2 id="founder-title">Dr. Andrew Bamusa Koroma</h2>
              <p>Youthility 2020 focuses on understanding the employment status and experiences of agricultural graduates across Sierra Leone.</p>
              <p className="founder-profile-note">The survey gathers information by current region of residence to support research and may help identify where future opportunities or support could be explored. It does not guarantee employment or assistance.</p>
            </div>
            <span className="founder-index">AGRICULTURE GRADUATE RESEARCH · SIERRA LEONE</span>
          </div>
        </section>

        <section className="regions-section content-width" id="regions" aria-labelledby="regions-title">
          <div className="section-heading"><div><p className="eyebrow">AGRICULTURAL GRADUATE SURVEY</p><h2 id="regions-title">Choose your region</h2></div><p>Select the region where you currently live, not where you studied. Each regional Google Form is intended to ask about agricultural education and employment.</p></div>
          <div className="region-grid">
            {regions.map((region, index) => (
              <article className={`region-card ${index === 4 ? 'region-card-last' : ''}`} key={region.id}>
                <div className="region-photo"><img src={region.image} alt={region.alt} loading="lazy" /><span className="region-number">0{index + 1}</span></div>
                <div className="region-card-body"><p className="region-districts">{region.districts}</p><h3>{region.name}<span className="region-country">Sierra Leone</span></h3><p className="region-description">{region.description}</p><button className="region-register" type="button" onClick={() => setSelectedRegion(region)}>View survey details <span aria-hidden="true">↗</span></button></div>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-section" aria-label="Research reminders">
          <div className="quote-inner content-width">
            <p className="eyebrow">WHY THIS RESEARCH MATTERS <span /> YOUTHILITY 2020</p>
            <div className="quote-stage" aria-live="polite" aria-atomic="true" key={activeQuote}>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>{youthQuotes[activeQuote]}</blockquote>
            </div>
            <div className="quote-footer">
              <span className="quote-attribution">Research aims—not a promise of assistance</span>
              <div className="quote-controls">
                <span className="quote-count">0{activeQuote + 1} <i /> 0{youthQuotes.length}</span>
                <button type="button" onClick={() => changeQuote(-1)} aria-label="Previous quote" title="Previous quote">←</button>
                <button type="button" onClick={() => setQuoteRotationPaused((paused) => !paused)} aria-label={quoteRotationPaused ? 'Resume quote rotation' : 'Pause quote rotation'} title={quoteRotationPaused ? 'Resume quote rotation' : 'Pause quote rotation'}>{quoteRotationPaused ? '▶' : 'Ⅱ'}</button>
                <button type="button" onClick={() => changeQuote(1)} aria-label="Next quote" title="Next quote">→</button>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section content-width" id="participate" aria-labelledby="participate-title">
          <div className="contact-intro">
            <p className="eyebrow">PARTICIPATION</p>
            <h2 id="participate-title">How to take part</h2>
            <p>This survey is for people who have graduated in agriculture and currently live in Sierra Leone. Choose your current region above to find its Google Form.</p>
            <p className="participation-note">The form links will be added when each regional Google Form is ready. Taking part is voluntary.</p>
            <a className="text-link" href="#regions">Choose your region <span aria-hidden="true">↗</span></a>
          </div>
          <div className="participation-panel">
            <ol className="participation-steps">
              <li><span>01</span><div><h3>Select where you live</h3><p>Choose your current region in Sierra Leone, not the region where you studied.</p></div></li>
              <li><span>02</span><div><h3>Open its Google Form</h3><p>Use the regional form to share your agricultural education and employment information.</p></div></li>
              <li><span>03</span><div><h3>Review before submitting</h3><p>Check the form’s privacy information and submit only details relevant to the survey.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="privacy-section content-width" id="privacy" aria-labelledby="privacy-title">
          <div className="privacy-symbol" aria-hidden="true">◎</div>
          <div className="privacy-copy"><p className="eyebrow">YOUR INFORMATION, USED WITH PURPOSE</p><h2 id="privacy-title">Data use &amp; privacy</h2><p>This website does not collect or store survey responses. When available, each regional Google Form will collect information for research into agricultural graduates’ education and employment in Sierra Leone. Findings may inform research and consideration of possible opportunities or support, but no job or assistance is guaranteed.</p></div>
          <p className="privacy-launch-note">Before collecting responses, publish a privacy notice with each Google Form explaining who is responsible for the data, how it will be used and shared, who can access it, how long it will be kept, and how participants can ask questions.</p>
        </section>
      </main>

      <footer className="site-footer"><div className="content-width footer-inner"><a className="brand brand-footer" href="#top"><span className="brand-mark" aria-hidden="true">Y</span><span className="brand-name">Youthility <strong>2020</strong></span></a><nav className="footer-nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#founder">Founder</a><a href="#participate">How to take part</a><a href="#privacy">Data use</a></nav><p>Researching agricultural graduate employment across Sierra Leone.</p><span>© Youthility 2020</span></div></footer>
      {selectedRegion && <RegistrationDialog region={selectedRegion} onClose={() => setSelectedRegion(null)} />}
    </div>
  );
}

export default App;