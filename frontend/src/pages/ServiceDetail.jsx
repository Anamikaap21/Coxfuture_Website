import { useParams, Link } from 'react-router';
import { ArrowUpRight, ArrowRight, Check, ChevronDown, Code2, Cloud, BrainCircuit, Smartphone, ShieldCheck, BarChart3, Layers } from 'lucide-react';
import { SERVICES } from '../data/services';
import { SERVICE_CONTENT } from '../data/serviceContent';
import ContactForm from '../components/ContactForm/ContactForm';
import { Button } from '../components/Buttons/Button';
import NotFound from './NotFound';
import './ServiceDetail.css';

const ICONS = { Code2, Cloud, BrainCircuit, Smartphone, ShieldCheck, BarChart3 };
const RELATED = {
  'web-development': ['mobile-app-development', 'custom-software-development', 'cloud-solutions'],
  'mobile-app-development': ['web-development', 'custom-software-development', 'cybersecurity'],
  'custom-software-development': ['cloud-solutions', 'data-analytics', 'ai-machine-learning'],
  'cloud-solutions': ['cybersecurity', 'custom-software-development', 'data-analytics'],
  'ai-machine-learning': ['data-analytics', 'custom-software-development', 'cloud-solutions'],
  cybersecurity: ['cloud-solutions', 'web-development', 'custom-software-development'],
  'data-analytics': ['ai-machine-learning', 'custom-software-development', 'cloud-solutions'],
};
const JUMP_LINKS = [['overview', 'Overview'], ['deliverables', 'Deliverables'], ['approach', 'Our approach'], ['planning', 'Project planning'], ['faqs', 'FAQs']];

function Paragraphs({ section }) {
  return section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug);
  const content = SERVICE_CONTENT[slug];
  if (!service || !content) return <NotFound />;
  const Icon = ICONS[service.icon] || Code2;
  const [overview, capability, quality, approach, planning] = content.sections;
  const heading = content.title.replace(' | CoxFuture', '');
  const location = heading.match(/ in (Noida|India)$/)?.[0] || '';

  return (
    <main id="main-content" className="cx-page cx-service-page" data-service={slug}>
      <section className="cx-subpage-hero cx-sd-hero">
        <div className="cx-subpage-hero-inner">
          <nav aria-label="Breadcrumb" className="cx-sd-breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span>
            <Link to="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>
          <div className="cx-sd-hero-grid">
            <div>
              <span className="cx-eyebrow light">{service.badge}</span>
              <h1>{heading.slice(0, heading.length - location.length)}<span className="cx-it">{location}</span></h1>
              <p>{content.intro}</p>
              <div className="cx-sd-actions">
                <Button href="#service-enquiry" variant="primary" showArrow>Discuss your project</Button>
                <Button to="/portfolio" variant="secondary-dark">Explore our work</Button>
              </div>
              <span className="cx-sd-location">Based in Noida · Working with businesses across India and internationally</span>
            </div>
            <aside className="cx-sd-service-panel" aria-label={`${service.title} focus areas`}>
              <div className="cx-sd-panel-top"><span className="cx-sd-icon"><Icon size={28} aria-hidden="true" /></span><span className="cx-sd-number">SERVICE / {service.number}</span></div>
              <p className="cx-sd-panel-label">BUILT AROUND YOUR BUSINESS</p>
              <p className="cx-sd-panel-title">{service.shortTitle}</p>
              <ul>{service.subServices.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}<ArrowUpRight size={18} aria-hidden="true" /></li>)}</ul>
              <div className="cx-sd-panel-note"><Check size={17} aria-hidden="true" /><span>{service.engagementNote}</span></div>
            </aside>
          </div>
        </div>
      </section>
      <nav className="cx-sd-jump" aria-label="On this service page"><div>{JUMP_LINKS.map(([id, label]) => <a key={id} href={`#service-${id}`}>{label}<ArrowRight size={13} aria-hidden="true" /></a>)}</div></nav>
      <section id="service-overview" className="cx-band cx-band-white">
        <div className="cx-container cx-sd-editorial">
          <div><span className="cx-eyebrow">01 / THE RIGHT FOUNDATION</span><h2 className="cx-h2">{overview.heading}</h2></div>
          <div className="cx-sd-prose"><Paragraphs section={overview} /><Link className="cx-sd-text-link" to="/industries">Explore solutions for your industry <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <section id="service-deliverables" className="cx-band cx-band-grey">
        <div className="cx-container">
          <div className="cx-head"><div><span className="cx-eyebrow">02 / WHAT WE DELIVER</span><h2 className="cx-h2">Clear scope.<span className="cx-it">Practical deliverables.</span></h2></div><p className="cx-head-p">{service.description}</p></div>
          <ul className="cx-sd-deliverables">{service.deliverables.map((item, index) => <li key={item}><span className="cx-sd-delivery-num">0{index + 1}</span><Check size={20} aria-hidden="true" /><p>{item}</p></li>)}</ul>
          <div className="cx-sd-feature-grid">
            {[capability, quality].map((section, index) => <article key={section.heading} className="cx-sd-feature"><span className="cx-sd-feature-label"><span className="cx-sd-mini-icon">{index === 0 ? <Layers size={20} aria-hidden="true" /> : <ShieldCheck size={20} aria-hidden="true" />}</span>{index === 0 ? 'DESIGNED FOR YOUR WORKFLOW' : 'BUILT FOR EVERYDAY USE'}</span><h3>{section.heading}</h3><div className="cx-sd-prose"><Paragraphs section={section} /></div></article>)}
          </div>
        </div>
      </section>
      <section id="service-approach" className="cx-band cx-band-charcoal cx-sd-approach">
        <div className="cx-container cx-sd-editorial">
          <div><span className="cx-eyebrow light">03 / OUR APPROACH</span><h2 className="cx-h2 light">{approach.heading}</h2><div className="cx-sd-path" aria-hidden="true"><span>Define</span><ArrowRight size={16} /><span>Deliver</span><ArrowRight size={16} /><span>Review</span></div></div>
          <div className="cx-sd-approach-steps">{approach.paragraphs.map((paragraph, index) => <div key={paragraph}><span>0{index + 1}</span><p>{paragraph}</p></div>)}</div>
        </div>
      </section>
      <section id="service-planning" className="cx-band cx-band-white">
        <div className="cx-container cx-sd-planning-grid">
          <div><span className="cx-eyebrow">04 / PLAN WITH CLARITY</span><h2 className="cx-h2">{planning.heading}</h2><div className="cx-sd-prose"><Paragraphs section={planning} /></div></div>
          <aside className="cx-sd-stack-box"><Layers size={26} aria-hidden="true" /><h3>Tools chosen for<span> your requirements.</span></h3><p>Technology choices follow the scope, existing systems and people who will use the solution.</p><ul>{service.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul><p className="cx-sd-stack-note">{service.engagementNote}</p></aside>
        </div>
      </section>
      <section id="service-faqs" className="cx-band cx-band-grey">
        <div className="cx-container cx-sd-faq-grid">
          <div><span className="cx-eyebrow">05 / GOOD QUESTIONS</span><h2 className="cx-h2">Before you<span className="cx-it">get started.</span></h2><p className="cx-sd-faq-intro">Answers to common questions about {service.title.toLowerCase()}.</p><a className="cx-sd-text-link" href="#service-enquiry">Ask about your project <ArrowUpRight size={16} aria-hidden="true" /></a></div>
          <div className="cx-sd-faqs">{content.faqs.map(([question, answer], index) => <details key={question} name={`service-faq-${slug}`}><summary><span className="cx-sd-faq-num">0{index + 1}</span><span>{question}</span><ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
      <section id="service-enquiry" className="cx-band cx-band-purple-dark">
        <div className="cx-container cx-sd-enquiry-grid">
          <div className="cx-sd-enquiry-copy"><span className="cx-eyebrow light">LET’S BUILD WHAT’S NEXT</span><h2 className="cx-h2 ink">Your next project.<span className="cx-it">A clearer way forward.</span></h2><p>Tell us what you need from {service.title.toLowerCase()}. Share your goals, current systems and priorities so we can discuss the right scope.</p><ul><li><Check size={18} aria-hidden="true" />Your business goals and intended users</li><li><Check size={18} aria-hidden="true" />Features, integrations and dependencies</li><li><Check size={18} aria-hidden="true" />Budget expectations and preferred timeline</li></ul><Link className="cx-sd-text-link" to="/about">Get to know CoxFuture <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          <div className="cx-contact-form-card cx-sd-form"><span className="cx-eyebrow">START A CONVERSATION</span><h3>Discuss {service.shortTitle}</h3><p>Tell us a little about your project.</p><ContactForm key={slug} defaultService={service.title} sourcePage={`service-${service.slug}`} /></div>
        </div>
      </section>
      <section className="cx-band cx-band-white">
        <div className="cx-container"><div className="cx-head"><div><span className="cx-eyebrow">CONNECTED CAPABILITIES</span><h2 className="cx-h2">Build on<span className="cx-it">the right foundations.</span></h2></div><Button to="/services" variant="outline">View all services</Button></div>
          <div className="cx-sd-related">{RELATED[slug].map((relatedSlug) => { const other = SERVICES.find((item) => item.slug === relatedSlug); const RelatedIcon = ICONS[other.icon] || Code2; return <Link key={other.slug} to={`/services/${other.slug}`}><div><span className="cx-sd-mini-icon"><RelatedIcon size={22} aria-hidden="true" /></span><ArrowUpRight size={20} aria-hidden="true" /></div><h3>{other.title}</h3><p>{other.description}</p><span className="cx-sd-related-label">Explore service <ArrowRight size={15} aria-hidden="true" /></span></Link>; })}</div>
        </div>
      </section>
    </main>
  );
}
