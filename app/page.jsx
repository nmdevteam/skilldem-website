import Image from 'next/image'
import data from './data.json'
import Icon from './icon-svg'
import Motion from './motion'

const WA = 'https://wa.me/919544412500'
const IG = 'https://www.instagram.com/skilldem_edu/'
const nav = [['Home', '#top'], ['Our Platforms', '#platforms'], ['About', '#about'], ['Why Us', '#why'], ['Contact', '#contact']]
const platforms = [
  ['Education', 'Skilldem Edu', 'Admission guidance and education pathways.', 'bxs-graduation', ['Admission consulting', 'India and abroad', 'Application support'], '/assets/platform-education.jpg', 'A student studying mathematics in front of a chalkboard', 'https://edu.skilldem.com/'],
  ['Learning', 'Skilldem Learning', 'Training shaped around what industry needs.', 'bx-chalkboard', ['Industry-oriented training', 'Practical skills', 'Placement support'], '/assets/platform-learning.jpg', 'A classroom prepared for practical learning', 'https://learning.skilldem.com/'],
  ['Online study', 'Skilldem Online Study', 'Learn digitally, from wherever you are.', 'bx-laptop', ['Online study platform', 'Digital learning', 'Flexible access'], '/assets/platform-online-study.jpg', 'A learner following an online lesson at a computer', 'https://study.skilldem.com/'],
]
const points = [['bx-compass', 'Expert guidance', 'Clear advice for your goals.'], ['bx-buildings', 'Industry focus', 'Training linked to real work.'], ['bx-globe', 'India and abroad', 'Support for both routes.'], ['bxs-group', 'Students first', 'Your interests lead the advice.']]
const why = [['bx-rocket', 'Career-focused', 'Choices made with your future job in mind.'], ['bx-check-shield', 'Reliable guidance', 'Straight answers before you decide.'], ['bx-support', 'Dedicated support', 'Help through each stage of the process.'], ['bx-globe', 'Global options', 'Look beyond borders when it suits you.']]
const steps = [['Talk to us', 'Share your interests and goals.'], ['Choose a path', 'Compare the options that fit you.'], ['Move forward', 'Get help with your application or training.']]
const faq = data.ld['@graph'].find((x) => x['@type'] === 'FAQPage').mainEntity

const Brand = ({ tone = 'dark' }) => (
  <a className="brand" href="#top" aria-label="Skilldem home">
    <Image src={`/assets/logo-${tone}.webp`} width={40} height={40} alt="" />
    <span>SKILL<b>DEM</b><small>edu</small></span>
  </a>
)
const Social = () => (<>
  <a className="round" href={IG} aria-label="Instagram"><Icon n="bxl-instagram" /></a>
  <a className="round" href={WA} aria-label="WhatsApp"><Icon n="bxl-whatsapp" /></a>
</>)
const links = nav.map(([t, h]) => <a key={t} href={h}>{t}</a>)

export default function Home() {
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data.ld) }} />
    <Motion />
    <header><div className="w bar">
      <Brand />
      <nav aria-label="Main">{links}</nav>
      <div className="acts"><Social /><a className="btn" href={WA}>Get Started <Icon n="bx-right-arrow-alt" a="nudge" /></a></div>
      <details className="menu"><summary aria-label="Menu"><Icon n="bx-menu" /></summary><div>{links}<a href={WA}>Get Started</a></div></details>
    </div></header>
    <main>
      <section className="hero">
        <div className="pic"><Image src="/assets/hero.webp" fill priority sizes="100vw" alt="A student with a backpack walks through a door and comes out as a working professional" /></div>
        <svg className="wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <path className="rib" d="M0 20C260 170 560 170 860 100S1280 20 1440 50V100C1240 60 1100 90 880 140S300 200 0 80Z" />
          <path fill="#fff" d="M0 120C240 180 520 130 800 140S1200 170 1440 110V160H0Z" />
        </svg>
        <div className="w copy">
          <p className="kick">Your future starts here</p>
          <h1><span>One door.</span><span>One decision.</span><span>A whole new</span><span>FUTURE.</span></h1>
          <p>The right course and the right college can take you from a student with a backpack to a professional with a purpose.</p>
          <a className="btn" href="#platforms">Explore Our Platforms <Icon n="bx-right-arrow-alt" a="nudge" /></a>
        </div>
      </section>
      <section className="w sec" id="platforms">
        <div className="head rv"><span className="tag">Our platforms</span><h2>Three platforms. <em>One vision.</em></h2><p>Pick the path that fits where you are today.</p></div>
        <div className="plats">{platforms.map(([tag, name, text, icon, list, image, imageAlt, url], i) => (
          <a className="plat rv" key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name} website (opens in a new tab)`}>
            <div className="plat-image"><Image src={image} fill sizes="(max-width: 860px) 100vw, 33vw" alt={imageAlt} /><span>{tag}</span></div>
            <div className="top"><Icon n={icon} /><b aria-hidden="true">0{i + 1}</b></div>
            <small>{tag}</small><h3>{name}</h3><p>{text}</p>
            <ul>{list.map((x) => <li key={x}><Icon n="bx-check" />{x}</li>)}</ul>
            <span className="more">Open platform <Icon n="bx-right-arrow-alt" /></span>
          </a>))}
        </div>
      </section>
      <section className="tint" id="about"><div className="w sec abt">
        <div className="shot rv"><Image src="/assets/hero.webp" fill sizes="(max-width:860px) 180vw, 1000px" alt="Students studying together on a bright campus" /><p><Icon n="bxs-graduation" a="float" />Empowering Future</p></div>
        <div className="rv"><span className="tag">About Skilldem</span><h2>The right direction <em>changes everything</em></h2><p>Skilldem is an education agency helping students find their way, with expert guidance, industry-oriented training and admission support for careers in India and abroad.</p>
          <ul>{points.map(([i, t, s]) => <li key={t}><Icon n={i} /><div><h3>{t}</h3><p>{s}</p></div></li>)}</ul>
          <a className="btn" href={WA}>Talk to us <Icon n="bx-right-arrow-alt" a="nudge" /></a></div>
      </div></section>
      <section className="dark" id="why"><div className="w sec">
        <div className="head rv"><span className="tag">Why us</span><h2>Why choose <em>Skilldem?</em></h2><p>Support that stays with you from first question to next step.</p></div>
        <ul className="whys">{why.map(([i, t, s]) => <li className="rv" key={t}><Icon n={i} a="float" /><h3>{t}</h3><p>{s}</p></li>)}</ul>
        <ol className="steps">{steps.map(([t, s], i) => <li className="rv" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{s}</p></li>)}</ol>
      </div></section>
      <section className="w sec qa" id="faq">
        <div className="side rv"><span className="tag">FAQ</span><h2>Questions <em>students ask</em></h2><p>Still unsure? Send us a message.</p><a className="btn" href={WA}><Icon n="bxl-whatsapp" />Ask on WhatsApp</a></div>
        <div>{faq.map((f, i) => <details className="rv" name="faq" key={f.name} open={i === 0}><summary>{f.name}<Icon n="bx-plus" /></summary><p>{f.acceptedAnswer.text}</p></details>)}</div>
      </section>
    </main>
    <footer id="contact" className="ft">
      <div className="w cta rv"><div><h2>Ready to open your door?</h2><p>Tell us your goal and we will guide your next step.</p></div>
        <div className="acts"><a className="btn" href={WA}><Icon n="bxl-whatsapp" />WhatsApp us</a><a className="btn ghost" href="tel:+919544412500"><Icon n="bx-phone" />Call now</a></div></div>
      <div className="w cols">
        <div><Brand tone="light" /><p>Admission consulting, industry-oriented training and online study for students in India and abroad.</p><div className="acts"><Social /><a className="round" href="tel:+919544412500" aria-label="Call us"><Icon n="bx-phone" /></a></div></div>
        <nav aria-label="Quick links"><h3>Quick links</h3>{links}<a href="#faq">FAQ</a></nav>
        <nav aria-label="Platforms"><h3>Platforms</h3>{platforms.map(([, n,,,,,, url]) => <a key={n} href={url} target="_blank" rel="noopener noreferrer">{n}</a>)}</nav>
        <nav aria-label="Services"><h3>Services</h3>{['Admissions in India', 'Admissions abroad', 'Training with placements', 'Online study'].map((s) => <a key={s} href={`${WA}?text=${encodeURIComponent('I want to know about ' + s)}`}>{s}</a>)}</nav>
        <div><h3>Contact</h3><a href="tel:+919544412500"><Icon n="bx-phone" />+91 95444 12500</a><a href={WA}><Icon n="bxl-whatsapp" />WhatsApp chat</a><a href={IG}><Icon n="bxl-instagram" />@skilldem_edu</a><a href="https://www.skilldem.com"><Icon n="bx-globe" />www.skilldem.com</a></div>
      </div>
      <p className="giant" aria-hidden="true">SKILLDEM</p>
      <div className="w legal"><p>© 2026 Skilldem. All rights reserved.</p><p>Learn • Grow • Achieve</p><a href="#top">Back to top <Icon n="bx-up-arrow-alt" /></a></div>
    </footer>
    <a className="fab" href={WA} aria-label="Chat on WhatsApp"><Icon n="bxl-whatsapp" a="ring" /></a>
  </>)
}
