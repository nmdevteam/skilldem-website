import Image from 'next/image'
import data from './data.json'
import Icon from './icon-svg'
import Motion from './motion'

const WA = 'https://wa.me/919544412500'
const IG = 'https://www.instagram.com/skilldem_edu/'
const nav = [['Home', '#top'], ['Our Platforms', '#platforms'], ['About', '#about'], ['Why Us', '#why'], ['Contact', '#contact']]
const platforms = [
  ['Education', 'Skilldem Edu', 'Admission guidance and healthcare education pathways in India and abroad.', 'bx-plus-medical'],
  ['Learning', 'Skilldem Learning', 'Industry-oriented training with placement support.', 'bx-chalkboard'],
  ['Online study', 'Skilldem Online Study', 'Online study and digital learning opportunities.', 'bx-laptop'],
]
const points = [['bxs-graduation', 'Expert guidance'], ['bx-buildings', 'Industry-focused training'], ['bx-globe', 'India and abroad support'], ['bxs-group', 'Student-first approach']]
const why = [['bx-rocket', 'Career-focused learning'], ['bx-check-shield', 'Reliable guidance'], ['bx-support', 'Dedicated support'], ['bx-globe', 'Global opportunities']]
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
        <h2 className="mid rv">Our <em>Platforms</em></h2>
        <p className="mid rv">Three platforms. One vision. Your future.</p>
        <div className="grid three">{platforms.map(([tag, name, text, icon]) => (
          <article className="card rv" key={name}>
            <small>{tag}</small><h3>{name}</h3><p>{text}</p>
            <a href={`${WA}?text=${encodeURIComponent('I want to know about ' + name)}`}>Enquire <Icon n="bx-right-arrow-alt" /></a>
            <Icon n={icon} a="big" />
          </article>))}
        </div>
      </section>
      <section className="tint" id="about"><div className="w sec about">
        <Image className="rv" src="/assets/students-campus.webp" width={1212} height={264} sizes="(max-width:860px) 100vw, 480px" alt="Students walking towards a college campus" />
        <div className="rv"><h2>About <em>Skilldem</em></h2><p>Skilldem is an education agency helping students find the right direction, with expert guidance, industry-oriented training and admission support for careers in India and abroad.</p></div>
        <ul className="rv">{points.map(([i, t]) => <li key={t}><Icon n={i} />{t}</li>)}</ul>
      </div></section>
      <section className="w sec" id="courses">
        <h2 className="mid rv">Healthcare <em>course admissions</em></h2>
        <div className="grid three">{data.courses.map(([n, d]) => (
          <a className="course rv" key={n} href={`${WA}?text=${encodeURIComponent('I want guidance for ' + n)}`}>
            <h3>{n}</h3><p>{d}</p><span>Enquire <Icon n="bx-right-arrow-alt" /></span>
          </a>))}
        </div>
      </section>
      <section className="tint" id="why"><div className="w sec">
        <h2 className="mid rv">Why choose <em>Skilldem?</em></h2>
        <ul className="grid four">{why.map(([i, t]) => <li className="rv" key={t}><Icon n={i} a="float" />{t}</li>)}</ul>
      </div></section>
      <section className="w sec faq" id="faq">
        <h2 className="mid rv">Questions <em>students ask</em></h2>
        {faq.map((f) => <details className="rv" key={f.name}><summary>{f.name}</summary><p>{f.acceptedAnswer.text}</p></details>)}
      </section>
    </main>
    <footer id="contact"><div className="w foot">
      <div><Brand tone="light" /><p>Empowering Future.</p></div>
      <div><p>Connect with us</p><div className="acts"><Social /><a className="round" href="tel:+919544412500" aria-label="Call +91 95444 12500"><Icon n="bx-phone" /></a></div></div>
      <nav aria-label="Footer">{links}</nav>
    </div><p className="w">© 2026 Skilldem. All rights reserved.</p></footer>
    <a className="fab" href={WA} aria-label="Chat on WhatsApp"><Icon n="bxl-whatsapp" a="ring" /></a>
  </>)
}
