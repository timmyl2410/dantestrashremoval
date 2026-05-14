import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CheckCircle,
  Clock,
  Construction,
  Hammer,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sofa,
  Star,
  Trash2,
  Truck,
  Waves
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

const phoneDisplay = '603-401-5234';
const phoneHref = 'tel:6034015234';
const textHref = 'sms:6034015234';
const email = 'd2pistone4@gmail.com';

const services = [
  { icon: Truck, title: 'Junk Removal', desc: 'Fast junk removal in Haverhill MA and across Merrimack Valley for homes, rentals, and businesses.' },
  { icon: Sofa, title: 'Furniture Removal', desc: 'Couches, mattresses, tables, dressers, office furniture, and bulky items hauled without the hassle.' },
  { icon: Boxes, title: 'Appliance Removal', desc: 'Removal for old refrigerators, washers, dryers, stoves, and heavy appliances.' },
  { icon: Hammer, title: 'Shed Removal', desc: 'Shed removal near me, shed demolition, deck removal, hot tub removal, and above ground pool removal.' },
  { icon: Trash2, title: 'Cleanout Services', desc: 'Basement cleanouts, attic cleanouts, garage cleanouts, cellar cleanouts, and full property cleanouts.' },
  { icon: Construction, title: 'Debris Removal', desc: 'Construction debris removal Haverhill, yard debris removal, renovation waste, and job-site cleanup.' }
];

const galleryProjects = [
  {
    title: 'Shed Removal',
    caption: 'Old backyard shed removed completely, leaving the area open and ready for the next project.',
    before: '/before1.JPEG',
    after: '/after1.jpeg',
    beforeAlt: 'Old backyard shed before shed removal',
    afterAlt: 'Cleared backyard space after shed removal'
  },
  {
    title: 'Basement Cleanout',
    caption: 'Crowded basement cleared out with open floor space left behind.',
    before: '/before2.jpeg',
    after: '/after2.jpeg',
    beforeAlt: 'Cluttered basement before junk removal cleanout',
    afterAlt: 'Open basement floor after Dante trash removal cleanout'
  },
  {
    title: 'Room Cleanout',
    caption: 'Packed room emptied so the hardwood floors and windows are usable again.',
    before: '/before3.jpeg',
    after: '/after3.jpeg',
    beforeAlt: 'Packed room before home cleanout service',
    afterAlt: 'Empty room after home junk removal cleanout'
  },
  {
    title: 'Garage Cleanout',
    caption: 'Stored household items and bulky junk hauled away from the garage.',
    before: '/before4.jpeg',
    after: '/after4.jpeg',
    beforeAlt: 'Garage before household junk removal',
    afterAlt: 'Garage after household junk removal'
  },
  {
    title: 'Yard Debris Removal',
    caption: 'Pile of wood debris removed from the yard, leaving the lawn clear.',
    before: '/before5.jpeg',
    after: '/after5.jpeg',
    beforeAlt: 'Wood debris pile in yard before debris removal',
    afterAlt: 'Cleared yard after wood debris removal'
  },
  {
    title: 'Hot Tub Removal',
    caption: 'Old hot tub removed from the deck with the space cleared afterward.',
    before: '/before6.jpeg',
    after: '/after6.jpeg',
    beforeAlt: 'Old hot tub on deck before removal',
    afterAlt: 'Deck cleared after hot tub removal'
  }
];

const reviews = [
  {
    text: 'Showed up same day and cleared everything fast. Fair price, easy communication, and the area was swept clean before they left.',
    name: 'Mike R.',
    area: 'Haverhill, MA',
    service: 'Garage cleanout'
  },
  {
    text: 'Dante removed our old shed with zero hassle. He explained the price up front, worked hard, and left the yard looking great.',
    name: 'Kelly M.',
    area: 'Methuen, MA',
    service: 'Shed removal'
  },
  {
    text: 'Super professional and reliable. We texted photos, got a quick quote, and they handled the furniture removal the next morning.',
    name: 'Jason P.',
    area: 'Salem, NH',
    service: 'Furniture removal'
  }
];

const serviceAreas = [
  'Haverhill MA',
  'Methuen MA',
  'Lawrence MA',
  'West Newbury MA',
  'Salem NH',
  'Newton NH',
  'Plaistow NH',
  'Merrimack Valley'
];

const serviceOptions = [
  'Junk Removal',
  'Furniture Removal',
  'Appliance Removal',
  'Shed Removal / Shed Demolition',
  'Deck Removal',
  'Hot Tub Removal',
  'Basement Cleanout',
  'Attic Cleanout',
  'Garage Cleanout',
  'Full Property Cleanout',
  'Construction Debris Removal',
  'Yard Debris Removal',
  'Cellar Cleanout',
  'Above Ground Pool Removal'
];

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data as any).toString()
    });

    alert('Thanks. Dante will get back to you as soon as possible.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white pb-16 text-slate-950 md:pb-0">
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-white/15 bg-slate-950 shadow-2xl md:hidden">
        <a href={phoneHref} className="flex items-center justify-center gap-2 bg-orange-500 px-4 py-4 text-sm font-bold uppercase tracking-wide text-white">
          <Phone className="h-5 w-5" />
          Call Now
        </a>
        <a href={textHref} className="flex items-center justify-center gap-2 bg-emerald-600 px-4 py-4 text-sm font-bold uppercase tracking-wide text-white">
          <MessageSquare className="h-5 w-5" />
          Text Now
        </a>
      </div>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-black/85 via-slate-950/70 to-black/85" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1746730089001-c7c5ce13aad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1920"
          alt="Junk removal truck ready for fast local service"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-20 mx-auto max-w-6xl px-6 py-28 text-center">
          <ImageWithFallback
            src="/logo.png"
            alt="Dante's Trash Removal logo"
            className="mx-auto mb-8 h-28 w-auto max-w-[82vw] rounded-lg border border-white/20 bg-slate-950/80 object-contain p-3 shadow-2xl shadow-black/30 sm:h-36"
          />
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md">
            <Clock className="h-4 w-4 text-orange-400" />
            Always Open - Fast Response
          </div>
          <h1 className="mb-6 text-5xl font-black tracking-normal text-white sm:text-6xl md:text-8xl">
            Junk Removal Done Right in Merrimack Valley
          </h1>
          <p className="mx-auto mb-10 max-w-3xl text-xl text-white/90 md:text-2xl">
            Fast, insured junk removal for homes and businesses. Furniture, sheds, cleanouts, debris and more.
          </p>
          <div className="mb-12 flex flex-col justify-center gap-4 sm:flex-row">
            <a href={phoneHref} className="group inline-flex items-center justify-center gap-3 rounded-lg bg-orange-500 px-10 py-5 text-lg font-black uppercase tracking-wide text-white shadow-2xl shadow-orange-500/30 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600">
              <Phone className="h-6 w-6" />
              Call {phoneDisplay}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <button onClick={scrollToForm} className="inline-flex items-center justify-center gap-3 rounded-lg border-2 border-white/40 bg-white/10 px-10 py-5 text-lg font-black uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20">
              Get Free Quote
            </button>
          </div>
          <div className="grid gap-3 text-white sm:grid-cols-2 lg:grid-cols-4">
            {['Fully Insured', 'Free Estimates', 'Fast Turnaround', 'Local & Reliable'].map((item) => (
              <div key={item} className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-md">
                <CheckCircle className="h-5 w-5 text-orange-400" />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-6 text-white">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          <a href={phoneHref} className="flex items-center justify-center gap-3 rounded-lg bg-orange-500 px-6 py-4 font-black uppercase transition-all hover:bg-orange-600">
            <Phone className="h-5 w-5" />
            Call Now
          </a>
          <a href={textHref} className="flex items-center justify-center gap-3 rounded-lg bg-emerald-600 px-6 py-4 font-black uppercase transition-all hover:bg-emerald-700">
            <MessageSquare className="h-5 w-5" />
            Text Us Today
          </a>
          <button onClick={scrollToForm} className="flex items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/10 px-6 py-4 font-black uppercase transition-all hover:bg-white/15">
            Free Quote
          </button>
        </div>
      </section>

      <section className="bg-white px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="mb-4 block text-sm font-black uppercase tracking-widest text-orange-600">Services</span>
            <h2 className="mb-5 text-4xl font-black text-slate-950 md:text-6xl">Junk Removal Services Built for Real Jobs</h2>
            <p className="mx-auto max-w-3xl text-lg text-slate-600">
              No job too big or too small. Dante's Trash Removal handles the lifting, hauling, and clean sweep after the job.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="group rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-2xl">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-slate-950 text-orange-400 transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-2xl font-black text-slate-950">{service.title}</h3>
                <p className="text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-slate-100 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="mb-4 block text-sm font-black uppercase tracking-widest text-orange-600">Before & After Results</span>
            <h2 className="mb-5 text-4xl font-black text-slate-950 md:text-6xl">Real Spaces Cleared Fast</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Before-after job photos show what fast junk hauling Merrimack Valley service should look like.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {galleryProjects.map((project) => (
              <div key={project.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative grid grid-cols-2">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                    <ImageWithFallback src={project.before} alt={project.beforeAlt} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded bg-black/80 px-3 py-2 text-sm font-bold text-white">Before</span>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                    <ImageWithFallback src={project.after} alt={project.afterAlt} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                    <span className="absolute right-3 top-3 rounded bg-orange-500 px-3 py-2 text-sm font-bold text-white">After</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h3 className="mb-2 text-xl font-black text-slate-950">{project.title}</h3>
                    <p className="text-sm text-slate-600">{project.caption}</p>
                  </div>
                  <span className="hidden rounded bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700 sm:inline-flex">Cleaned out</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(249,115,22,0.18),transparent_45%,rgba(22,163,74,0.12))]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <span className="mb-4 block text-sm font-black uppercase tracking-widest text-orange-400">Why Choose Us</span>
            <h2 className="mb-5 text-4xl font-black md:text-6xl">Built to Show Up, Work Hard, and Leave It Clean</h2>
            <p className="mx-auto max-w-3xl text-lg text-slate-300">
              Dante's Trash Removal is a local, blue-collar crew with premium communication and a no-excuses work ethic.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Fast Scheduling', Clock],
              ['Fair Pricing', BadgeCheck],
              ['Friendly Local Crew', MapPin],
              ['We Do The Heavy Lifting', Boxes],
              ['Clean Sweep After Every Job', Waves],
              ['Fully Insured Service', ShieldCheck]
            ].map(([text, Icon]) => (
              <div key={text as string} className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-400/60 hover:bg-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-500">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-lg font-black">{text as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="mb-4 block text-sm font-black uppercase tracking-widest text-orange-600">Service Areas</span>
            <h2 className="mb-5 text-4xl font-black text-slate-950 md:text-6xl">Local Junk Removal Across Merrimack Valley</h2>
            <p className="mx-auto max-w-3xl text-lg text-slate-600">
              Based in Haverhill, MA and serving nearby Massachusetts and New Hampshire towns with fast-response junk removal Salem NH, cleanouts, and hauling.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-lg bg-slate-950 p-8 text-white shadow-2xl md:p-10">
              <MapPin className="mb-8 h-14 w-14 text-orange-400" />
              <span className="mb-3 block text-sm font-black uppercase tracking-widest text-orange-400">Home Base</span>
              <h3 className="mb-5 text-4xl font-black">Haverhill, MA</h3>
              <p className="mb-8 text-lg text-slate-300">
                Need junk gone today? Call Dante for junk removal Haverhill MA, construction debris removal Haverhill, and cleanout services near me.
              </p>
              <a href={phoneHref} className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-4 font-black uppercase text-white hover:bg-orange-600">
                Call for Same Day Service
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {serviceAreas.map((area) => (
                <div key={area} className="flex items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-white hover:shadow-xl">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-lg font-black text-slate-950">{area}</p>
                    <p className="text-sm text-slate-600">Junk removal & hauling</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="mb-4 block text-sm font-black uppercase tracking-widest text-orange-600">Testimonials</span>
            <h2 className="mb-5 text-4xl font-black text-slate-950 md:text-6xl">People Call Back When the Job Gets Done Right</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Realistic local feedback from customers who needed fast, affordable, reliable hauling.
            </p>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.name} className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <div className="mb-5 flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-orange-500 text-orange-500" />
                  ))}
                </div>
                <p className="mb-6 text-lg text-slate-700">"{review.text}"</p>
                <div className="border-t border-slate-200 pt-5">
                  <p className="font-black text-slate-950">{review.name}</p>
                  <p className="text-sm text-slate-600">{review.area} - {review.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-orange-500 px-6 py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-slate-950/10" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-black md:text-6xl">Need Junk Gone Today?</h2>
          <p className="mb-10 text-xl text-white/95 md:text-2xl">Call or text Dante now for a free quote. Fast response, fair pricing, hassle-free service.</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a href={phoneHref} className="inline-flex items-center justify-center gap-3 rounded-lg bg-white px-10 py-5 text-lg font-black uppercase text-orange-600 shadow-2xl transition-all hover:-translate-y-1">
              <Phone className="h-6 w-6" />
              Call Now
            </a>
            <a href={textHref} className="inline-flex items-center justify-center gap-3 rounded-lg bg-slate-950 px-10 py-5 text-lg font-black uppercase text-white shadow-2xl transition-all hover:-translate-y-1">
              <MessageSquare className="h-6 w-6" />
              Text Now
            </a>
          </div>
        </div>
      </section>

      <section id="contact-form" className="bg-white px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <span className="mb-4 block text-sm font-black uppercase tracking-widest text-orange-600">Get Free Quote</span>
            <h2 className="mb-5 text-4xl font-black text-slate-950 md:text-6xl">Tell Us What Needs to Go</h2>
            <p className="text-lg text-slate-600">Send the details or call/text {phoneDisplay} for the fastest response.</p>
          </div>

          <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-2xl md:p-10">
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>Do not fill this out: <input name="bot-field" /></label>
            </p>
            <div className="mb-6">
              <label className="mb-3 block text-lg font-black text-slate-950">Name *</label>
              <input type="text" name="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-lg border-2 border-slate-200 bg-white px-5 py-4 text-lg outline-none transition-all focus:border-orange-500" placeholder="Your name" />
            </div>
            <div className="mb-6">
              <label className="mb-3 block text-lg font-black text-slate-950">Email *</label>
              <input type="email" name="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full rounded-lg border-2 border-slate-200 bg-white px-5 py-4 text-lg outline-none transition-all focus:border-orange-500" placeholder="you@example.com" />
            </div>
            <div className="mb-6">
              <label className="mb-3 block text-lg font-black text-slate-950">Phone Number *</label>
              <input type="tel" name="phone" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full rounded-lg border-2 border-slate-200 bg-white px-5 py-4 text-lg outline-none transition-all focus:border-orange-500" placeholder="(603) 401-5234" />
            </div>
            <div className="mb-6">
              <label className="mb-3 block text-lg font-black text-slate-950">Service Needed *</label>
              <select name="service" required value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full rounded-lg border-2 border-slate-200 bg-white px-5 py-4 text-lg outline-none transition-all focus:border-orange-500">
                <option value="">Select a service</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="mb-7">
              <label className="mb-3 block text-lg font-black text-slate-950">Message</label>
              <textarea name="message" rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full resize-none rounded-lg border-2 border-slate-200 bg-white px-5 py-4 text-lg outline-none transition-all focus:border-orange-500" placeholder="Tell us what you need removed, your town, and when you want it gone." />
            </div>
            <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-lg bg-orange-500 px-10 py-5 text-lg font-black uppercase text-white shadow-xl shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600">
              Send Request
              <ArrowRight className="h-6 w-6" />
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 grid gap-10 md:grid-cols-3">
            <div>
              <ImageWithFallback
                src="/logo.png"
                alt="Dante's Trash Removal logo"
                className="mb-5 h-20 w-auto rounded-lg border border-white/10 bg-slate-900 object-contain p-2"
              />
              <h3 className="mb-4 text-3xl font-black text-orange-400">Dante's Trash Removal</h3>
              <p className="text-slate-400">Fast, affordable, reliable junk removal based in Haverhill and serving Merrimack Valley.</p>
            </div>
            <div>
              <h4 className="mb-5 text-xl font-black">Contact</h4>
              <div className="space-y-3 text-slate-400">
                <a href={phoneHref} className="flex items-center gap-2 transition-colors hover:text-white"><Phone className="h-4 w-4 text-orange-400" />{phoneDisplay}</a>
                <a href={`mailto:${email}`} className="flex items-center gap-2 transition-colors hover:text-white"><Mail className="h-4 w-4 text-orange-400" />{email}</a>
                <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-orange-400" />Always Open</p>
              </div>
            </div>
            <div>
              <h4 className="mb-5 text-xl font-black">Service Areas</h4>
              <p className="text-slate-400">Haverhill, Methuen, Lawrence, West Newbury, Salem NH, Newton NH, Plaistow NH, and Merrimack Valley.</p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-slate-500">
            <p>© 2026 Dante's Trash Removal. All rights reserved. | <a href="https://lulldigital.com/" target="_blank" rel="noopener noreferrer" className="text-orange-400 transition-colors hover:text-orange-300">Website by Lull Digital</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
