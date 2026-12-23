import React from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneIcon,
  ZapIcon,
  FactoryIcon,
  DropletIcon,
  FlameIcon,
  CpuIcon,
  MailIcon,
  ShieldCheckIcon,
} from './Icons';

const quickServices = [
  {
    title: 'All Electrical Works',
    tagline: 'Fans, lights, switchboards & fault repairs',
    icon: <ZapIcon size={22} className="text-cyan" />,
  },
  {
    title: 'House Wiring',
    tagline: 'New buildings, MCB/DB panels & inverter routing',
    icon: <CpuIcon size={22} className="text-cyan" />,
  },
  {
    title: 'Industrial Works',
    tagline: 'Control panels, motor wiring & factory setups',
    icon: <FactoryIcon size={22} className="text-purple" />,
  },
  {
    title: 'Plumbing Works',
    tagline: 'Motor pumps, pipe leaks & sanitary fittings',
    icon: <DropletIcon size={22} className="text-cyan" />,
  },
  {
    title: 'Welding Works',
    tagline: 'Gates, grills, railings & metal fabrication',
    icon: <FlameIcon size={22} className="text-purple" />,
  },
];

const MobileHome = ({ user }) => {
  return (
    <div className="section container" style={{ paddingTop: '14px', paddingBottom: '24px' }}>
      {/* Compact Brand Overview Card */}
      <div className="glass-card" style={{ padding: '20px 18px', borderRadius: '20px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
          <span className="hero-badge" style={{ margin: 0, padding: '4px 10px', fontSize: '0.74rem' }}>
            <ZapIcon size={13} className="text-cyan" /> Handyman Services
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.74rem', fontWeight: '700', color: '#10b981' }}>
            <ShieldCheckIcon size={14} /> 24/7 Safe Work
          </span>
        </div>

        <h1 style={{ fontSize: '1.45rem', fontWeight: '800', lineHeight: '1.2', margin: '0 0 8px' }}>
          POOJITHA REDDY <span className="text-gradient">ELECTRICALS</span>
        </h1>

        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '0 0 14px', lineHeight: '1.45' }}>
          Managed by <strong>V. Vinay Kumar Reddy</strong> — Residential & Industrial electrical, wiring, plumbing, and welding services.
        </p>

        <div className="hero-info-card" style={{ padding: '12px 14px', borderRadius: '14px', margin: 0 }}>
          <div className="info-row">
            <span className="info-label">Handyman:</span>
            <span className="info-value">V. Vinay Kumar Reddy</span>
          </div>
          <div className="info-row">
            <span className="info-label">Helpline:</span>
            <a href="tel:8498870697" className="info-value text-cyan highlight-phone">
              <PhoneIcon size={14} /> 84988 70697
            </a>
          </div>
          <div className="info-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
            <span className="info-label">Service Area:</span>
            <span className="info-value">Residential & Industrial</span>
          </div>
        </div>
      </div>

      {/* Categorized Services Quick Picker */}
      <div style={{ marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', padding: '0 2px' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: '800', margin: 0 }}>Our Services</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tap to book</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {quickServices.map((service) => (
            <Link
              key={service.title}
              to={
                user
                  ? `/book?service=${encodeURIComponent(service.title)}`
                  : `/auth?redirect=book&service=${encodeURIComponent(service.title)}`
              }
              className="glass-card"
              style={{
                padding: '14px 16px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <div className="service-icon-wrapper" style={{ width: '42px', height: '42px', flexShrink: 0 }}>
                {service.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.94rem', fontWeight: '700', marginBottom: '2px' }}>{service.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {service.tagline}
                </div>
              </div>
              <span className="text-cyan" style={{ fontSize: '1rem', fontWeight: '700' }}>&rarr;</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Compact Direct Assistance Card */}
      <div className="glass-card" style={{ padding: '18px', textAlign: 'center', borderRadius: '18px' }}>
        <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: '800' }}>Need Direct Assistance?</h3>
        <p style={{ margin: '0 0 14px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          Available 8:00 AM – 8:00 PM daily for home & industrial inquiries.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="tel:8498870697" className="btn btn-primary btn-sm" style={{ flex: '1 1 130px', justifyContent: 'center' }}>
            <PhoneIcon size={15} /> Call 84988 70697
          </a>
          <Link to="/contact" className="btn btn-secondary btn-sm" style={{ flex: '1 1 130px', justifyContent: 'center' }}>
            <MailIcon size={15} /> Send Inquiry
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MobileHome;
