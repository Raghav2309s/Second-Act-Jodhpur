import React, { useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Users,
  HeartHandshake,
  BookOpen,
  Music2,
  Palette,
  HandHeart,
  Building2,
  ChevronDown,
  Quote,
  PhoneCall
} from 'lucide-react';
import { config } from './config';

const activities = [
  [
    'Teach & share a skill',
    'Lead a small session on classical music, painting, Rajasthani recipes, gardening, or lessons from your working years.',
    Music2,
    'peach'
  ],
  [
    'Intergenerational conversations',
    'Sit down with students and young professionals in Jodhpur to trade stories, life advice, and fresh perspectives.',
    BookOpen,
    'sage'
  ],
  [
    'Sunday adda & circles',
    'Join relaxed, interest-based meetups—books, morning walks, board games, or tea-time discussions—with no pressure to perform.',
    Users,
    'lavender'
  ],
  [
    'Local workshops & outings',
    'Take part in hands-on craft sessions, heritage walks, and neighbourhood gatherings planned together by members.',
    Palette,
    'yellow'
  ]
];

const audiences = [
  [
    'Senior citizens',
    'Come for a cup of chai, share a hobby, or just listen in. No prior experience or tech skills needed.',
    'Join the community',
    'senior',
    HeartHandshake
  ],
  [
    'Volunteers & students',
    'Help organise local meetups, assist elders with digital tools, and learn directly from another generation.',
    'Volunteer with us',
    'volunteer',
    HandHeart
  ],
  [
    'Local spaces & organisations',
    'Have a courtyard, café, library, or community hall in Jodhpur? Partner with us to host a weekend session.',
    'Host or partner with us',
    'partner',
    Building2
  ]
];

export default function App() {
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState(0);

  const wa = config.whatsapp
    ? `https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Hi Second Act Jodhpur, I'd like to know more.")}`
    : '';
  const phoneHref = config.whatsapp ? `tel:+${config.whatsapp}` : '';
  const mail = config.email ? `mailto:${config.email}` : '';

  const join = (t) => {
    setMenu(false);
    window.open(config.forms[t], '_blank', 'noopener,noreferrer');
  };

  const faqs = [
    ['Is Second Act an old-age home or care service?', 'No. It is a neighbourhood community initiative focused on friendship, skill-sharing, and intergenerational meetups.'],
    ['Who can participate?', 'Senior citizens, families, students, volunteers, and local spaces interested in hosting or joining gatherings in Jodhpur.'],
    ['Are activities already running?', 'We are currently forming our founding circle in Jodhpur. Meetups will start as we connect with initial members and local hosts.'],
    ['How can I get involved?', 'Fill out the short interest form above, message or call us on WhatsApp at +91 82099 97099, or send us an email.']
  ];

  return <div>
    <header className="header">
      <a className="brand" href="#top"><img src="/second-act-logo.png" alt="Second Act Jodhpur" className="brand-logo" /></a>
      <button className="hamb" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? 'nav show' : 'nav'}>
        <a href="#about" onClick={() => setMenu(false)}>Why we started</a>
        <a href="#what" onClick={() => setMenu(false)}>What we do</a>
        <a href="#join" onClick={() => setMenu(false)}>Get involved</a>
        <a href="#faq" onClick={() => setMenu(false)}>FAQs</a>
        <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
        <button className="btn dark" onClick={() => join('senior')}>Join as a member <ArrowUpRight/></button>
      </nav>
    </header>

    <main id="top">
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><i/> A COMMUNITY INITIATIVE IN JODHPUR</div>
          <h1>Retirement shouldn’t mean <em>stepping back from life.</em></h1>
          <p className="lede">A local space for Jodhpur’s seniors to share lifelong skills, host casual sessions, learn something new, and stay connected with neighbours across generations.</p>
          <div className="actions">
            <button className="btn dark" onClick={() => join('senior')}>Join as a member <ArrowUpRight/></button>
            <a className="btn outline" href="#what">See what we do <ArrowRight/></a>
          </div>
          <p className="note">Free to join · Hosted locally across Jodhpur</p>
        </div>
        <div className="hero-image">
          <div className="photo" role="img" aria-label="A community gathering of people across generations"/>
          <div className="sticker">✳ &nbsp; More connection.<br/> &nbsp;&nbsp;&nbsp;&nbsp; Right here in Jodhpur.</div>
          <span className="photo-caption">
            Mehrangarh Fort · Photo: <a href="https://commons.wikimedia.org/wiki/File:20191210_Mehrangarh_Fort,_Jodhpur_1016_7834.jpg" target="_blank" rel="noreferrer">Jakub Hałun</a> / <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
          </span>
        </div>
        <div className="watermark">SECOND ACT</div>
      </section>
      <div className="belief">
        <div className="wrap belief-in">
          <span>WHAT WE BELIEVE</span>
          <b>Age doesn't take away the need to belong, create or contribute.</b>
          <i>✳</i>
        </div>
      </div>
      <section className="wrap section" id="about">
        <div className="kicker">WHY WE STARTED</div>
        <div className="two">
          <h2>Decades of skill and stories deserve <em>an audience.</em></h2>
          <div className="bodycopy">
            <p className="lead">After years of running households, businesses, classrooms, and offices, retirement can quietly shrink your daily circle.</p>
            <p>Second Act Jodhpur brings older adults and younger residents together—not for charity or care, but for genuine conversation, skill-sharing, and friendship.</p>
            <blockquote className="founder-note">
              “I started Second Act in Jodhpur after noticing how much wisdom, humour, and talent sits idle right in our own neighbourhoods—from retired teachers and musicians to home cooks and storytellers. This is simply a welcoming table for everyone to share what they know.”
              <cite>— Rajkumar Arya, Founder</cite>
            </blockquote>
          </div>
        </div>
      </section>
      <section className="pillars">
        <div className="wrap">
          <div className="kicker light">HOW IT WORKS</div>
          <div className="pillar-grid">
            {[
              ['Connect', 'Meet neighbours, build friendships, and join small, interest-based circles across Jodhpur.', Users],
              ['Contribute', 'Teach a hobby, host a casual talk, mentor a student, or share stories from your career and life.', HeartHandshake],
              ['Continue', 'Pick up a new skill, explore local workshops, and keep doing what brings you joy.', Sparkles]
            ].map(([t, d, I]) => <article className="pillar" key={t}><span><I /></span><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>
      <section className="wrap section" id="what">
        <div className="kicker">WHAT YOU CAN DO HERE</div>
        <div className="heading-row">
          <h2>There is more than<br /><em>one way to belong.</em></h2>
          <p>From sharing a lifelong passion to making a new friend, we want to create simple ways for people to participate.</p>
        </div>
        <div className="activity-grid">
          {activities.map(([t, d, I, c]) => <article className={`activity ${c}`} key={t}>
            <div className="activity-top">
              <I />
            </div>
            <h3>{t}</h3>
            <p>{d}</p>
            <ArrowUpRight className="arr" />
          </article>)}
        </div>
      </section>
      <section className="quote">
        <div className="wrap">
          <Quote />
          <blockquote>Every neighbourhood in Jodhpur is full of stories waiting to be shared over a cup of chai.</blockquote>
          <small>SECOND ACT JODHPUR</small>
        </div>
      </section>
      <section className="wrap section" id="join">
        <div className="kicker">GET INVOLVED</div>
        <div className="heading-row">
          <h2>Everyone has<br /><em>a role to play.</em></h2>
          <p>We are building this community together with Jodhpur’s elders, students, and local spaces.</p>
        </div>
        <div className="audiences">
          {audiences.map(([t, d, label, type, I]) => <article className="audience" key={type}><span><I /></span><h3>{t}</h3><p>{d}</p><button className="textlink" onClick={() => join(type)}>{label} <ArrowUpRight /></button></article>)}
        </div>
      </section>
      <section className="faq" id="faq">
        <div className="wrap faqgrid">
          <div><div className="kicker">COMMON QUESTIONS</div><h2>Good to<br /><em>know.</em></h2></div>
          <div>{faqs.map(([q, a], i) => <div className="faqitem" key={q}><button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}>{q}<ChevronDown className={faq === i ? 'rot' : ''} /></button>{faq === i && <p>{a}</p>}</div>)}</div>
        </div>
      </section>
      <section className="closing wrap">
        <div className="kicker light">JOIN OUR FOUNDING CIRCLE</div>
        <h2>Come be part of<br /><em>Second Act Jodhpur.</em></h2>
        <p>We are putting together our very first group of members and volunteers in Jodhpur. Register your interest or reach out directly on WhatsApp or phone.</p>
        <div className="actions">
          <button className="btn cream" onClick={() => join('senior')}>Register your interest <ArrowUpRight /></button>
          {wa && <a className="btn cream" href={wa} target="_blank" rel="noopener noreferrer">Message on WhatsApp <ArrowUpRight /></a>}
          {phoneHref && <a className="btn cream" href={phoneHref}><PhoneCall /> Call +91 82099 97099</a>}
        </div>
        <span className="bigstar">✳</span>
      </section>
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">GET IN TOUCH</span><h2>Reach out anytime.</h2><p>Prefer a quick phone call or WhatsApp message over filling out a form? Contact us directly using any of the options below.</p></div>
          <div className="contact-grid">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="contact-card"><h3>WhatsApp</h3><p>Message us directly.</p><span>+91 82099 97099</span></a>
            <a href={phoneHref} className="contact-card"><h3>Phone Call</h3><p>Speak with our team.</p><span>Call +91 82099 97099</span></a>
            <a href={mail} className="contact-card"><h3>Email</h3><p>For questions and hosting ideas.</p><span>Send an email</span></a>
            <a href={config.instagram} target="_blank" rel="noopener noreferrer" className="contact-card"><h3>Instagram</h3><p>Follow updates & stories.</p><span>@secondactjodhpur</span></a>
          </div>
        </div>
      </section>
    </main>
    <footer>
      <div className="wrap foot">
        <a className="brand" href="#top"><img src="/second-act-logo.png" alt="Second Act Jodhpur" className="brand-logo" /></a>
        <p>Your experience still has something to give.</p>
        <div><a href="#about">Why we started</a><a href="#what">What we do</a><a href="#join">Get involved</a><a href="#contact">Contact</a></div>
        <div className="footer-contact"><a href={mail}>{config.email}</a><a href={phoneHref}>+91 82099 97099</a><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href={config.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><p>{config.location}</p></div>
      </div>
      <div className="wrap footbottom"><span>© {new Date().getFullYear()} Second Act Jodhpur</span><span>A community initiative in development · Jodhpur, Rajasthan</span></div>
    </footer>
  </div>
}
