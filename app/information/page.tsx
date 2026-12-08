'use client';

import { useEffect, useState } from 'react';
import { useHeader } from '../../components/HeaderContext';
import { track } from '@amplitude/unified';

const BESTIES = [
  { name: 'Andreas Bjørseth', url: 'https://www.andreasbjorseth.com/' },
  { name: 'Dev Dhunsi', url: 'https://devdhunsi.com/' },
  { name: 'Duy Nguyen', url: 'https://www.vitaboy.net/' },
  { name: 'Elise Tobiasson', url: 'https://www.elisetobiasson.com/' },
  { name: 'Helen Korpak', url: 'https://helenkorpak.com/' },
  { name: 'Io Sivertsen', url: 'https://iosivertsen.com/' },
  { name: 'Jelsen Lee Innocent', url: 'https://jelsenjelsenjelsen.com/' },
  { name: 'Jessie Jones', url: 'https://www.jessie.no/' },
  { name: 'Malin Longva', url: 'https://www.malinlongva.com/' },
  { name: 'Mario de la Ossa', url: 'https://mariodelaossa.com/' },
  { name: 'Dan Mariner', url: 'https://www.danmariner.com/' },
  { name: 'Tonje Thilesen', url: 'https://www.tonjethilesen.com/' },
];

export default function Information() {
  const { navigate } = useHeader();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
  track('Information Viewed');
}, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        navigate('/');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <>
      <style>{`
       

        html {
          font-size: 62.5%;
        }

        body {
          line-height: 2.0em;
          font-size: 1.3em;
          letter-spacing: 0.05em;
        }

        .info-content {
          padding: 15rem 4rem 8rem 4rem;
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20rem;
          font-size: 1.06em;
          line-height: 1.8em;
          color: #fff;
          max-width: 1600px;
        }

        .contact-column {
          text-align: right;
        }

        /* Mobile styles */
        @media (max-width: 768px) {
          html {
            font-size: 50%;
          }

          body {
            font-size: 1.6em;
            line-height: 1.8em;
          }

          .info-content {
            padding: 10rem 2rem 4rem 2rem;
            text-align: center;
            font-size: 0.9em;
          }

          .info-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
            max-width: 600px;
            margin: 0 auto;
          }

          .contact-column {
            text-align: center;
            display: none;
          }
        }
      `}</style>

      {/* Persistent background underlay */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#0d0c0b',
        zIndex: -1
      }} />

      <div style={{
        minHeight: '100vh',
        backgroundColor: '#0d0c0b',
        position: 'relative',
        fontFamily: '"Maison Neue", Arial, sans-serif',
        color: '#fff'
      }}>
        <div className="info-content">
          {/* Bio - Mobile only (desktop shows it in the header) */}
          <p style={{
            display: isMobile ? 'block' : 'none',
            marginBottom: '4rem',
            fontSize: '1.06em',
            lineHeight: '1.8em'
          }}>
            Ayo Akinsete is a Nigerian-American photographer born and raised between two continents. He currently resides and works between Oslo, Norway and the US.
          </p>

          <div className="info-grid">
            {/* Left Column - Clients & Info */}
            <div>
              <p style={{ marginBottom: '25px' }}>
                Selected editorial clients include Interview, The New York Times Magazine, The New Yorker, Konfekt — Monocle, Gossamer, Khaos Magazine, Ambivalence Magazine, Sucré Paper, and Objektiv Press.
              </p>

              <p style={{ marginBottom: '25px' }}>
                Selected commercial clients include brands and publications across Oslo, Norway and the US.
              </p>

              <p style={{ marginBottom: '4rem' }}>
                Works have been exhibited in Høstutstillingen, Bomuldsfabriken Kunsthall, and Kunstnernes Hus.
              </p>

              {/* Contact Info - Mobile only, before Besties */}
              {isMobile && (
                <div style={{ marginTop: '4rem', marginBottom: '6rem' }}>
                  <div style={{ marginBottom: '0.8rem' }}>
                    <a href="mailto:aakinsete@gmail.com" onClick={() => track('Email Clicked')} style={{ color: '#fff', textDecoration: 'none' }}>
                      aakinsete@gmail.com
                    </a>
                  </div>
                  <div style={{ marginBottom: '3rem', color: '#fff' }}>
                    +47 94870313
                  </div>
                  <div>
                   <a
  href="https://instagram.com/ayoakinsete"
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => track('Instagram Clicked')}
  style={{ color: '#999', textDecoration: 'none' }}
>
  Instagram ↗
</a>
                  </div>
                </div>
              )}

              {/* Besties Section */}
<div style={{ marginTop: '8rem' }}>
  <h3 style={{
    fontSize: '1.4rem',
    fontWeight: 'normal',
    marginBottom: '1.5rem',
    color: '#fff'
  }}>
    Besties
  </h3>

  <div style={{ lineHeight: '1.6', color: '#fff' }}>
    {BESTIES.map((bestie) => (
      <div key={bestie.name}>
        <a
          href={bestie.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('Besties Link Clicked', { besty_name: bestie.name })}
          style={{ color: '#fff', textDecoration: 'none' }}
        >
          {bestie.name}
        </a>
      </div>
    ))}
  </div>
</div>
 </div>

            {/* Right Column - Contact */}
            <div className="contact-column">
              <div style={{ marginBottom: '0.8rem' }}>
                <a href="mailto:aakinsete@gmail.com" onClick={() => track('Email Clicked')} style={{ color: '#fff', textDecoration: 'none' }}>
  aakinsete@gmail.com
</a>
              </div>
              <div style={{ marginBottom: '3rem', color: '#fff' }}>
                +47 94870313
              </div>
              <div>
                <a
  href="https://instagram.com/ayoakinsete"
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => track('Instagram Clicked')}
  style={{ color: '#999', textDecoration: 'none' }}
>
  Instagram ↗
</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}