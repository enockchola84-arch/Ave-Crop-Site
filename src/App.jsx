import React, { useState, useEffect } from 'react';
import './index.css';

// ============================================================================
// 1. EASY MEDIA & SOCIAL MEDIA CONFIGURATION (PASTE YOUR URLS HERE)
// ============================================================================
const CEO_WHATSAPP = '260976709465'; // Elijah Chisanga (CEO) WhatsApp number

const MEDIA_CONFIG = {
  // Site Logo URL (Place your logo image in the public/ folder, e.g. public/logo-ave.jpg -> '/logo-ave.jpg')
  logoUrl: '/logo-ave.jpg',

  // Social Media Account URLs (Replace with your exact page/channel links)
  socials: {
    facebook: 'https://www.facebook.com/share/184Kb1o97P/', // Paste Ave-Crop Facebook Page URL here
    linkedin: 'https://lnkd.in/p/d63_iqyH', // Paste Ave-Crop LinkedIn URL here
    whatsapp: `https://wa.me/${CEO_WHATSAPP}?text=Hello%20Ave-Crop%20Business%20Solutions%20Ltd,%20I%20would%20like%20to%20inquire%20about%20your%20agricultural%20equipment%20and%20services.`,
    youtube: 'https://youtu.be/HEyFQo9RUWQ?si=3qki0MDLsmtlP7VK', // Paste Ave-Crop YouTube Channel URL here
  },

  // Hero Visual Slideshow Images (Replace imageUrl with your own hosted photos if desired)
  heroSlides: [
    {
      tag: 'Empowering Agriculture • Advancing Growth',
      title: 'Shaping the Future of Modern Farming in Zambia',
      subtitle:
        'Cutting-edge tractors, precision planters, irrigation systems, and agribusiness branding solutions built to maximize your yields.',
      imageUrl:
        '/icon1.jpeg',
    },
    {
      tag: 'Advanced Irrigation Systems',
      title: 'Optimize Water Usage & Boost Crop Productivity',
      subtitle:
        'From Center Pivots and Drip Irrigation to Solar-Powered Pumping Equipment and Automated Moisture Sensors.',
      imageUrl:
        '/1.jpg',
    },
    {
      tag: 'Heavy-Duty Tractors & Planters',
      title: 'Reliable Machinery Built for Every Terrain',
      subtitle:
        'Orchard, Vineyard, Row Crop, Track, and Utility Tractors paired with precision seed drills and no-till planters.',
      imageUrl:
        '/2.jpg',
    },
    {
      tag: 'Agribusiness Media & Branding',
      title: 'Photography, Videography & Graphic Design',
      subtitle:
        'Helping your agricultural enterprise stand out with striking visuals and high-converting social media campaigns.',
      imageUrl:
        '/3.jpg',
    },
  ],

  // Photo Gallery URLs (Replace or add your own product/field image URLs)
  galleryImages: [
    {
      title: 'seedlings trays',
      category: 'images',
      imageUrl:
        '/seed1.jpg',
    },
    {
      title: 'drip irrigation system',
      category: 'Irrigation Systems',
      imageUrl:
        '/icon1.jpeg',
    },
    {
      title: 'ear tags for livestock',
      category: 'ear tags',
      imageUrl:
        '/eartag1.jpg',
    },
    {
      title: 'solar powered water pump',
      category: 'images',
      imageUrl:
        '/solarpump1.jpg',
    },
  ],

  // Facebook Page Video URLs
  // Paste your Facebook Video URLs in `facebookVideoUrl` below!
  // Example: 'https://www.facebook.com/YourPageName/videos/123456789012345/'
  facebookVideos: [
    {
      title: 'Ave-Crop Field Machinery & Tractor Showcase',
      description: 'Watch our agricultural machinery and equipment in action.',
      facebookVideoUrl: 'https://web.facebook.com/reel/1268893301845859',
    },
  ],
};

// ============================================================================
// 2. COMPANY PROFILE DATA (EXTRACTED DIRECTLY FROM AVE-CROP PDF)
// ============================================================================
const CONTACTS = [
  { name: 'Elijah Chisanga (CEO)', display: '+260 976 709 465', waNumber: '260976709465' },
  { name: 'Ave-Crop Sales & Support', display: '+260 972 305 638', waNumber: '260972305638' },
];

const EMAILS = [
  'Elijahchisanga9@gmail.com',
  'enockchola84@gmail.com',
  'Miyobanorman18@gmail.com',
];

const SERVICES_DATA = {
  Irrigation: [
    {
      title: '01. Surface Irrigation Equipment',
      items: ['Pipes and Fittings', 'Hose Reels', 'Sprinkler Heads', 'Impact & Gun Sprinklers', 'Flood, Furrow & Border Systems'],
    },
    {
      title: '02. Drip Irrigation Equipment',
      items: ['Drip Tubing & Drip Emitters', 'Micro-Irrigation Systems', 'Inline & Online Emitters', 'Drip Filters & Pressure Regulators'],
    },
    {
      title: '03. Sprinkler Irrigation Equipment',
      items: ['Center Pivot Systems', 'Linear Move & Solid Set Systems', 'Portable & Traveling Gun Sprinklers', 'Rotator & Pop-Up Sprinklers'],
    },
    {
      title: '04. Micro-Irrigation Equipment',
      items: ['Micro-Sprinklers & Mini-Sprinklers', 'Foggers & Misters', 'Micro-Jet Irrigation Systems'],
    },
    {
      title: '05. Pumping Equipment',
      items: ['Centrifugal & Submersible Pumps', 'Turbine Pumps', 'Diesel & Electric Pumps', 'Solar-Powered Pumps'],
    },
    {
      title: '06. Control, Monitoring & Fittings',
      items: ['Irrigation Controllers & Software', 'Moisture & Soil Sensors', 'Weather Stations & Flow Meters', 'Media/Screen/Disc Filters & Valves'],
    },
  ],
  Planters: [
    {
      title: '01. Planter Types',
      items: ['Row Crop Planters', 'Air & Vacuum Planters', 'Mechanical & Precision Planters', 'No-Till, Conservation & Strip-Till Planters'],
    },
    {
      title: '02. Seed Planting Equipment',
      items: ['Seed Drills & Air Drills', 'Box Drills & Grain Drills', 'Pasture & No-Till Drills', 'Precision & Broadcast Seeders'],
    },
    {
      title: '03. Planter Components',
      items: ['Planter Units & Seed Meters', 'Seed Hoppers', 'Fertilizer & Insecticide Attachments', 'Row Cleaners, Openers & Closing Wheels'],
    },
  ],
  Trays: [
    {
      title: '01. Standard & Cell Count Trays',
      items: ['Cell Packs & Seed Starting Trays', 'Nursery, Greenhouse & Propagation Trays', '6, 12, 24, 36, 48, 72, 128 & 200-Cell Trays'],
    },
    {
      title: '02. Specialized Trays & Brands',
      items: ['Mini Cell & Micro Green Trays', 'Herb, Vegetable, Flower & Tree Seedling Trays', 'Black Gold, Growers Supply, Hydrofarm & AgroMax'],
    },
    {
      title: '03. Material-Based Trays',
      items: ['Plastic, Polypropylene & Polystyrene Trays', 'Biodegradable, Wooden & Bamboo Seed Trays', 'Recycled Plastic, Self-Watering & Automated Trays'],
    },
  ],
  Tractors: [
    {
      title: 'Agricultural Tractors',
      items: ['Orchard Tractors', 'Vineyard Tractors', 'Row Crop Tractors', 'Track Tractors', 'Utility Tractors'],
    },
    {
      title: 'Equipment Repairs & Maintenance',
      items: ['Full Agricultural Equipment Repairs', 'Preventive Maintenance & Field Servicing', 'Genuine Spare Parts Supply'],
    },
  ],
  'Other Services': [
    {
      title: 'Agribusiness & Supply Chain',
      items: ['Food Supply', 'Forestry and Environmental Services', 'Agriculture Inputs Supply', 'Livestock & Fish Farming Equipment'],
    },
    {
      title: 'Social Media Marketing & Branding',
      items: ['Agricultural Photography & Videography', 'Custom Graphic Design & Company Profiles', 'Digital Brand Strategy for Agribusinesses'],
    },
  ],
};

const TEAM = [
  {
    name: 'Elijah Chisanga',
    role: 'CEO of Ave-Crop',
    phone: '260976709465',
    displayPhone: '+260 976 709 465',
    image: '/ceo.png',
  },
  {
    name: 'Mr presli Chisanga',
    role: 'Managing Director',
  },
  {
    name: 'Enock Chola',
    role: 'Operations & Sales Manager',
    phone: '260972305638',
    displayPhone: '+260 972 305 638',
    image: 'public/sales.jpg',
  },
  {
    name: 'Norman Miyoba',
    role: 'Media / Communications Manager',
    phone: '+260772111450',
    displayPhone: '+260772111450',
    image: 'public/media.jpeg',
  },
];

const TESTIMONIALS = [
  {
    client: 'Moses Simfukwe',
    quote:
      'The branding services provided by Ave-Crop have elevated our agribusiness to the next level. The team’s expertise in photography and graphic design was exactly what we needed.',
  },
  {
    client: 'Kabumbwe Hansingo',
    quote:
      'Ave-Crop has been an incredible partner for our farming needs. Highly recommend their services!',
  },
  {
    client: 'Madam Faith',
    quote:
      'Thank you very much Ave-Crop for your quality service and goods. I have received my items from Mbala and they are on point. Hope we keep working in this direction.',
  },
];

function TeamMemberAvatar({ member }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!member.image || imgFailed) {
    return (
      <div
        style={{
          width: '84px',
          height: '84px',
          borderRadius: '50%',
          background: 'var(--accent-green)',
          color: 'var(--bg-darkest)',
          fontWeight: 800,
          fontSize: '1.3rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1rem auto',
        }}
      >
        {member.name.split(' ').map((n) => n[0]).join('')}
      </div>
    );
  }

  return (
    <img
      src={member.image}
      alt={member.name}
      loading="lazy"
      onError={() => setImgFailed(true)}
      style={{
        width: '84px',
        height: '84px',
        borderRadius: '50%',
        objectFit: 'cover',
        objectPosition: 'top',
        margin: '0 auto 1rem auto',
        display: 'block',
        border: '2px solid var(--accent-green)',
      }}
    />
  );
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Irrigation');
  const [logoFailed, setLogoFailed] = useState(false);

  // Online Purchase Form State (sent directly to CEO WhatsApp)
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    customerPhone: '',
    location: '',
    category: 'Irrigation',
    itemDetails: '',
    quantity: '1',
  });

  // Auto-advance hero slideshow every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % MEDIA_CONFIG.heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % MEDIA_CONFIG.heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? MEDIA_CONFIG.heroSlides.length - 1 : prev - 1
    );
  };

  // Helper to convert any standard Facebook Video URL into an embeddable player URL
  const getFacebookEmbedUrl = (fbUrl) => {
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
      fbUrl
    )}&show_text=false&width=560`;
  };

  const handleOrderChange = (e) => {
    const { name, value } = e.target;
    setOrderForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();

    const message = [
      'Hello CEO (Elijah Chisanga), I would like to place an online order with Ave-Crop Business Solutions Ltd:',
      '',
      `• Client Name: ${orderForm.customerName.trim()}`,
      `• Client Phone: ${orderForm.customerPhone.trim()}`,
      `• Delivery / Site Location: ${orderForm.location.trim()}`,
      `• Category: ${orderForm.category}`,
      `• Item / Equipment / Service: ${orderForm.itemDetails.trim()}`,
      `• Quantity: ${orderForm.quantity}`,
    ].join('\n');

    const waUrl = `https://wa.me/${CEO_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 0.9rem',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    background: 'rgba(0, 0, 0, 0.28)',
    color: '#fff',
    fontSize: '0.95rem',
    marginTop: '0.35rem',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.88rem',
    fontWeight: 600,
    color: 'var(--text-light)',
  };

  return (
    <div>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand">
          {MEDIA_CONFIG.logoUrl && !logoFailed ? (
            <img
              src={MEDIA_CONFIG.logoUrl}
              alt="Ave-Crop Business Solutions Ltd Logo"
              className="brand-logo"
              onError={() => setLogoFailed(true)}
              style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
            />
          ) : (
            <div className="brand-badge">AC</div>
          )}
          <div className="brand-text">
            <h1>AVE-CROP</h1>
            <span>Business Solutions Ltd</span>
          </div>
        </a>
        <ul className="nav-links">
          <li><a href="#online-order">Order Online</a></li>
          <li><a href="#contact">Contact & Map</a></li>
        </ul>
      </nav>

      {/* EYE-CATCHING VISUAL SLIDESHOW */}
      <header id="home" className="hero-slider">
        {MEDIA_CONFIG.heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.imageUrl})` }}
          >
            <div className="slide-overlay" />
            <div className="slide-content">
              <span className="slide-tag">{slide.tag}</span>
              <h2>{slide.title}</h2>
              <p>{slide.subtitle}</p>
              <div className="hero-btns">
                <a
                  href={MEDIA_CONFIG.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  💬 Chat on WhatsApp
                </a>
                <a href="#services" className="btn-secondary">
                  Explore Equipment & Services
                </a>
              </div>
            </div>
          </div>
        ))}

        <button className="slider-arrow prev" onClick={prevSlide} aria-label="Previous Slide">
          ‹
        </button>
        <button className="slider-arrow next" onClick={nextSlide} aria-label="Next Slide">
          ›
        </button>

        <div className="slider-dots">
          {MEDIA_CONFIG.heroSlides.map((_, idx) => (
            <button
              key={idx}
              className={`dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </header>

      {/* ABOUT US & VISION */}
      <section id="about">
        <div className="section-header">
          <span>Who We Are</span>
          <h2>Empowering Agriculture, Advancing Growth</h2>
          <p>
            To become a leading agricultural solutions company
in Zambia and a trusted African agribusiness brand,
empowering farmers with affordable technology.
quality agricultural inputs, knowledge and market
opportunities.
          </p>
        </div>

        <div className="grid-2">
          <div className="card">
            <h3>About Ave-Crop Business Solutions Ltd</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              We are committed to shaping the future of farming with cutting-edge agricultural equipment
              designed to enhance efficiency, reduce costs, and maximize yields. We believe in more than
              just selling machinery—we partner with you on every step of your unique farming journey.
            </p>
            <ul>
              <li><strong>Tractors & Machinery:</strong> Durable equipment to streamline operations.</li>
              <li><strong>Irrigation Systems:</strong> Advanced solutions to optimize water usage.</li>
              <li><strong>Harvesting & Planting Tools:</strong> Precision equipment for maximum productivity.</li>
              <li><strong>Social Media Marketing & Branding:</strong> Photography, videography, and graphic design tailored for agriculture.</li>
            </ul>
          </div>

          <div className="card">
            <h3>Our Vision & Why Choose Us</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              To be a global leader in agricultural innovation, fostering a world where farming thrives
              through sustainable practices, advanced technologies, and inspired collaboration—ensuring
              every farmer has access to the tools needed to achieve maximum potential.
            </p>
            <ul>
              <li><strong>01. Sector Expertise:</strong> Deep understanding of agricultural challenges and opportunities in Zambia.</li>
              <li><strong>02. Passion for Innovation:</strong> Experienced specialists delivering sustainable, high-yield results.</li>
              <li><strong>03. Striking Agribusiness Branding:</strong> Engaging visual content that captivates your audience.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SERVICES CATALOG */}
      <section id="services" className="section-alt">
        <div className="section-header">
          <span>Complete Solutions</span>
          <h2>Our Equipment & Services</h2>
          <p>Select a category below to explore our full range of agricultural hardware and agribusiness services.</p>
        </div>

        <div className="tabs">
          {Object.keys(SERVICES_DATA).map((category) => (
            <button
              key={category}
              className={`tab-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {SERVICES_DATA[activeCategory].map((group, idx) => (
            <div className="card" key={idx}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PHOTO & FACEBOOK VIDEO GALLERY */}
      <section id="media">
        <div className="section-header">
          <span>Visual Showcase</span>
          <h2>Equipment Gallery & Facebook Page Videos</h2>
          <p>
            Explore our agricultural machinery in the field and watch our latest video updates directly from our Facebook page.
          </p>
        </div>

        {/* Image URLs Grid */}
        <h3 style={{ color: 'var(--accent-gold)', marginBottom: '1.2rem' }}>Featured Equipment & Field Photos</h3>
        <div className="grid-4" style={{ marginBottom: '3.5rem' }}>
          {MEDIA_CONFIG.galleryImages.map((photo, index) => (
            <div className="media-card" key={index}>
              <img src={photo.imageUrl} alt={photo.title} loading="lazy" />
              <div className="media-body">
                <span style={{ fontSize: '0.75rem', color: 'var(--accent-green)', fontWeight: 700 }}>
                  {photo.category}
                </span>
                <h4 style={{ marginTop: '4px', color: '#fff' }}>{photo.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Facebook Video URLs Grid */}
        <h3 style={{ color: 'var(--accent-gold)', marginBottom: '1.2rem' }}>Featured Facebook Videos</h3>
        <div className="grid-2">
          {MEDIA_CONFIG.facebookVideos.map((video, index) => (
            <div className="media-card" key={index}>
              <div className="video-wrapper">
                <iframe
                  src={getFacebookEmbedUrl(video.facebookVideoUrl)}
                  title={video.title}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="media-body">
                <h4 style={{ color: '#fff', marginBottom: '6px' }}>{video.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '10px' }}>
                  {video.description}
                </p>
                <a
                  href={video.facebookVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.88rem' }}
                >
                  Watch directly on Facebook →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM & CLIENT FEEDBACK */}
      <section id="team" className="section-alt">
        <div className="section-header">
          <span>Leadership & Trust</span>
          <h2>Meet Our Creative & Executive Team</h2>
          <p>
            Combining agricultural know-how, business acumen, and innovative media technology.
          </p>
        </div>

        <div className="grid-4" style={{ marginBottom: '4rem' }}>
          {TEAM.map((member, idx) => (
            <div className="card" key={idx} style={{ textAlign: 'center' }}>
              <TeamMemberAvatar member={member} />
              <h3>{member.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                {member.role}
              </p>
              <a
                href={`https://wa.me/${member.phone}?text=Hello%20${encodeURIComponent(member.name)},%20I%20found%20your%20contact%20on%20the%20Ave-Crop%20portfolio.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                WhatsApp: {member.displayPhone}
              </a>
            </div>
          ))}
        </div>

        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <span>Testimonials</span>
          <h2>Client Feedback</h2>
        </div>
        <div className="grid-3">
          {TESTIMONIALS.map((item, idx) => (
            <div className="card" key={idx}>
              <p style={{ fontStyle: 'italic', color: 'var(--text-light)', marginBottom: '1rem' }}>
                “{item.quote}”
              </p>
              <strong style={{ color: 'var(--accent-gold)' }}>— {item.client}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* ONLINE PURCHASE FORM DIRECT TO CEO WHATSAPP */}
      <section id="online-order">
        <div className="section-header">
          <span>Place Your Order</span>
          <h2>Online Purchase & Order Form</h2>
          <p>
            Fill in your details and order specifications below to send your order directly to CEO Elijah Chisanga on WhatsApp.
          </p>
        </div>

        <div className="card" style={{ maxWidth: '820px', margin: '0 auto' }}>
          <span className="credential-badge">DIRECT TO CEO WHATSAPP (+260 976 709 465)</span>
          <h3 style={{ marginTop: '0.5rem' }}>Customer & Order Details</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Submitting opens WhatsApp directly to the CEO with your complete order summary ready to send.
          </p>

          <form onSubmit={handleOrderSubmit}>
            <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label htmlFor="customerName" style={labelStyle}>Full Name *</label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  required
                  placeholder="e.g., Mwamba Banda"
                  value={orderForm.customerName}
                  onChange={handleOrderChange}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="customerPhone" style={labelStyle}>Your Phone / WhatsApp Number *</label>
                <input
                  id="customerPhone"
                  name="customerPhone"
                  type="tel"
                  required
                  placeholder="e.g., +260 97X XXX XXX"
                  value={orderForm.customerPhone}
                  onChange={handleOrderChange}
                  style={inputStyle}
                />
              </div>
            </div>

            <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label htmlFor="location" style={labelStyle}>Delivery / Farm / Site Location *</label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  placeholder="e.g., Chongwe / Lusaka / Kitwe"
                  value={orderForm.location}
                  onChange={handleOrderChange}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="category" style={labelStyle}>Equipment / Service Category</label>
                <select
                  id="category"
                  name="category"
                  value={orderForm.category}
                  onChange={handleOrderChange}
                  style={inputStyle}
                >
                  {Object.keys(SERVICES_DATA).map((cat) => (
                    <option key={cat} value={cat} style={{ color: '#000' }}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-2" style={{ gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label htmlFor="itemDetails" style={labelStyle}>Item / Equipment / Service Needed *</label>
                <input
                  id="itemDetails"
                  name="itemDetails"
                  type="text"
                  required
                  placeholder="e.g., Solar-Powered Pump, Drip Kit, 72-Cell Trays"
                  value={orderForm.itemDetails}
                  onChange={handleOrderChange}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="quantity" style={labelStyle}>Quantity *</label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  required
                  value={orderForm.quantity}
                  onChange={handleOrderChange}
                  style={inputStyle}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ cursor: 'pointer', border: 'none' }}>
              💬 Send Order to CEO on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* DIRECT WHATSAPP CONTACTS, EMAILS, SOCIAL LINKS & GOOGLE MAP */}
      <section id="contact" className="section-alt">
        <div className="section-header">
          <span>Let's Work Together</span>
          <h2>Contact Us & Business Location</h2>
          <p>
            Click any phone number below to message us directly on WhatsApp, or click an email address to send an inquiry.
          </p>
        </div>

        <div className="grid-2">
          {/* Direct Click-to-WhatsApp Numbers */}
          <div className="card">
            <h3>Direct WhatsApp Lines</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Tap any number to open a direct WhatsApp chat with our team:
            </p>
            {CONTACTS.map((c, idx) => (
              <a
                key={idx}
                href={`https://wa.me/${c.waNumber}?text=Hello%20Ave-Crop%20Business%20Solutions%20Ltd,%20I%20would%20like%20to%20inquire%20about%20your%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span>{c.name}</span>
                <span>💬 {c.display}</span>
              </a>
            ))}

            <h3 style={{ marginTop: '2rem' }}>Email Us Directly</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Click any email address to launch your email app:
            </p>
            {EMAILS.map((email, idx) => (
              <a
                key={idx}
                href={`mailto:${email}?subject=Inquiry%20-%20Ave-Crop%20Business%20Solutions%20Ltd`}
                className="contact-link"
              >
                <span>✉️ {email}</span>
                <span>Send Email →</span>
              </a>
            ))}
          </div>

          {/* Social Media Links & Interactive Location Map */}
          <div className="card">
            <h3>Connect With Us Online</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Follow our latest farm projects, equipment arrivals, and agribusiness tips:
            </p>
            <div className="social-bar">
              <a href={MEDIA_CONFIG.socials.facebook} target="_blank" rel="noopener noreferrer" className="social-btn fb">
                Facebook
              </a>
              <a href={MEDIA_CONFIG.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn li">
                LinkedIn
              </a>
              <a href={MEDIA_CONFIG.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="social-btn wa">
                WhatsApp
              </a>
              <a href={MEDIA_CONFIG.socials.youtube} target="_blank" rel="noopener noreferrer" className="social-btn yt">
                YouTube
              </a>
            </div>

            <h3 style={{ marginTop: '2rem' }}>Our Physical Location</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              📍 <strong>Plot No. 4797 along Katunjila Road in the Central Business District (near the Anti-Corruption Commission and Kulima Tower Bus Station).</strong>
            </p>
            <iframe
              title="Kulima Tower Building Direction Map - Lusaka"
              className="map-frame"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Kulima+Tower,+Lusaka,+Zambia&output=embed"
            />
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP WIDGET */}
      <a
        href={MEDIA_CONFIG.socials.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
      >
        💬 WhatsApp Us
      </a>

      {/* FOOTER */}
      <footer>
        <p style={{ color: '#fff', fontWeight: 700, marginBottom: '6px' }}>
          AVE-CROP BUSINESS SOLUTIONS LIMITED
        </p>
        <p>
          Plot No. 4797 along Katunjila Road in the Central Business District (near the Anti-Corruption Commission and Kulima Tower Bus Station)
        </p>
        <p style={{ marginTop: '8px', fontSize: '0.82rem' }}>
          © {new Date().getFullYear()} Ave-Crop Business Solutions Ltd. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
