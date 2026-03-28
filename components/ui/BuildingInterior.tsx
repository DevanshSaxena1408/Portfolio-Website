'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useCityContext } from '@/context/CityContext';
import { BUILDINGS, PERSONAL_INFO, EDUCATION, EXPERIENCE, SKILLS, PROJECTS } from '@/data/portfolio';

/* ═══════════════════════════════════════════════════
   ELEVATOR DOOR TRANSITION
   ═══════════════════════════════════════════════════ */
function ElevatorDoors({ isOpening, onComplete, buildingColor }: {
  isOpening: boolean;
  onComplete: () => void;
  buildingColor: string;
}) {
  useEffect(() => {
    if (isOpening) {
      const t = setTimeout(onComplete, 1200);
      return () => clearTimeout(t);
    }
  }, [isOpening, onComplete]);

  if (!isOpening) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 300, pointerEvents: 'none' }}>
      {/* Left door */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '50%', height: '100%',
        background: `linear-gradient(90deg, #020408 0%, ${buildingColor}11 100%)`,
        borderRight: `2px solid ${buildingColor}66`,
        animation: 'elevator-open-left 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
      }}>
        <div style={{
          position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
          width: 2, height: 60, background: `${buildingColor}44`,
        }} />
      </div>
      {/* Right door */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: '50%', height: '100%',
        background: `linear-gradient(270deg, #020408 0%, ${buildingColor}11 100%)`,
        borderLeft: `2px solid ${buildingColor}66`,
        animation: 'elevator-open-right 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
      }}>
        <div style={{
          position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)',
          width: 2, height: 60, background: `${buildingColor}44`,
        }} />
      </div>
      {/* Floor indicator */}
      <div style={{
        position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)',
        fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem',
        color: buildingColor, letterSpacing: '0.2em', zIndex: 301,
        textShadow: `0 0 15px ${buildingColor}`,
        animation: 'fade-in 0.4s ease forwards',
      }}>
        ▼ ENTERING BUILDING ▼
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   HQ TOWER — ABOUT ME
   ═══════════════════════════════════════════════════ */
function HQContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>⭐</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontSize: '1.4rem',
          color: '#00d4ff', letterSpacing: '0.15em', fontWeight: 700,
          textShadow: '0 0 20px rgba(0,212,255,0.4)',
          marginBottom: 8,
        }}>
          {PERSONAL_INFO.name}
        </h2>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem',
          color: 'rgba(0,212,255,0.6)', letterSpacing: '0.12em',
        }}>
          {PERSONAL_INFO.title} · {PERSONAL_INFO.specialization}
        </div>
        <div style={{
          fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)', marginTop: 6,
          fontFamily: 'JetBrains Mono, monospace',
        }}>
          📍 {PERSONAL_INFO.location} · 🏢 {PERSONAL_INFO.currentOrg}
        </div>
      </div>

      {/* Summary */}
      <div style={{
        background: 'rgba(0,212,255,0.03)', border: '1px solid rgba(0,212,255,0.1)',
        borderRadius: 12, padding: 20,
      }}>
        <div style={{
          fontFamily: 'Orbitron, monospace', fontSize: '0.55rem',
          color: 'rgba(0,212,255,0.5)', letterSpacing: '0.15em', marginBottom: 10,
        }}>
          ▸ MISSION STATEMENT
        </div>
        <p style={{
          fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)',
          lineHeight: 1.7, fontFamily: 'Outfit, sans-serif',
        }}>
          {PERSONAL_INFO.summary}
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { label: 'Projects', value: PERSONAL_INFO.stats.projects, color: '#00d4ff' },
          { label: 'Technologies', value: PERSONAL_INFO.stats.technologies, color: '#7b2fff' },
          { label: 'Years', value: PERSONAL_INFO.stats.yearsCoding, color: '#1db954' },
          { label: 'Roles', value: PERSONAL_INFO.stats.experiences, color: '#ff9900' },
          { label: 'CGPA', value: PERSONAL_INFO.stats.cgpa, color: '#0077b5' },
          { label: 'Role', value: 'Nokia R&D', color: '#e50914' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'rgba(0,10,30,0.5)', border: `1px solid ${s.color}22`,
            borderRadius: 10, padding: '14px 12px', textAlign: 'center',
          }}>
            <div style={{
              fontFamily: 'Orbitron, monospace', fontSize: '1.1rem',
              color: s.color, fontWeight: 700, textShadow: `0 0 10px ${s.color}55`,
            }}>{s.value}</div>
            <div style={{
              fontSize: '0.5rem', color: 'rgba(255,255,255,0.35)',
              fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em', marginTop: 4,
            }}>{s.label.toUpperCase()}</div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div>
        <div style={{
          fontFamily: 'Orbitron, monospace', fontSize: '0.6rem',
          color: 'rgba(0,212,255,0.5)', letterSpacing: '0.15em', marginBottom: 12,
        }}>
          ▸ EDUCATION
        </div>
        {EDUCATION.map((ed, i) => (
          <div key={i} style={{
            background: 'rgba(0,10,30,0.4)', border: '1px solid rgba(0,212,255,0.08)',
            borderLeft: `2px solid ${ed.current ? '#00d4ff' : 'rgba(0,212,255,0.15)'}`,
            borderRadius: '0 8px 8px 0', padding: '12px 16px', marginBottom: 8,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem',
                color: ed.current ? '#00d4ff' : 'rgba(255,255,255,0.6)', fontWeight: 600,
              }}>{ed.degree}{ed.stream ? ` — ${ed.stream}` : ''}</span>
              {ed.current && (
                <span style={{
                  fontSize: '0.5rem', color: '#00ff41', fontFamily: 'JetBrains Mono, monospace',
                  background: 'rgba(0,255,65,0.08)', padding: '2px 8px', borderRadius: 4,
                }}>CURRENT</span>
              )}
            </div>
            <div style={{
              fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginTop: 4,
              fontFamily: 'JetBrains Mono, monospace',
            }}>
              {ed.institution} · {ed.duration}
              {ed.cgpa && <span style={{ color: '#ff9900', marginLeft: 10 }}>CGPA: {ed.cgpa}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Interests */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {PERSONAL_INFO.interests.map(i => (
          <span key={i} style={{
            background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.15)',
            borderRadius: 20, padding: '5px 14px', fontSize: '0.65rem',
            color: 'rgba(0,212,255,0.7)', fontFamily: 'JetBrains Mono, monospace',
          }}>{i}</span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   INNOVATION CENTER — PROJECTS
   ═══════════════════════════════════════════════════ */
function ProjectsContent() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>💡</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem',
          color: '#e50914', letterSpacing: '0.12em', fontWeight: 700,
        }}>INNOVATION CENTER</h2>
        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace', marginTop: 4 }}>
          {PROJECTS.length} PROJECTS DEVELOPED
        </div>
      </div>

      {PROJECTS.map(p => (
        <div
          key={p.id}
          onClick={() => setSelected(selected === p.id ? null : p.id)}
          style={{
            background: selected === p.id ? 'rgba(229,9,20,0.06)' : 'rgba(0,10,30,0.4)',
            border: `1px solid ${selected === p.id ? p.categoryColor + '44' : 'rgba(255,255,255,0.06)'}`,
            borderRadius: 14, padding: '18px 20px', cursor: 'pointer',
            transition: 'all 0.3s',
            borderLeft: `3px solid ${p.categoryColor}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: '1.4rem' }}>{p.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem',
                color: p.categoryColor, fontWeight: 600, letterSpacing: '0.08em',
              }}>{p.name}</div>
              <div style={{
                fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)',
                fontFamily: 'JetBrains Mono, monospace', marginTop: 2,
              }}>{p.subtitle}</div>
            </div>
            <span style={{
              fontSize: '0.5rem', color: p.categoryColor,
              background: `${p.categoryColor}11`, padding: '3px 10px',
              borderRadius: 12, fontFamily: 'JetBrains Mono, monospace',
              border: `1px solid ${p.categoryColor}22`,
            }}>{p.category}</span>
          </div>

          {selected === p.id && (
            <div style={{ animation: 'slide-up 0.3s ease forwards' }}>
              <p style={{
                fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7,
                fontFamily: 'Outfit, sans-serif', margin: '12px 0',
              }}>{p.description}</p>

              <div style={{ marginBottom: 12 }}>
                <div style={{
                  fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)',
                  fontFamily: 'Orbitron, monospace', letterSpacing: '0.1em', marginBottom: 8,
                }}>KEY FEATURES</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {p.highlights.map(h => (
                    <div key={h} style={{
                      fontSize: '0.68rem', color: 'rgba(255,255,255,0.5)',
                      fontFamily: 'JetBrains Mono, monospace',
                    }}>▸ {h}</div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {p.technologies.map(t => (
                  <span key={t} style={{
                    background: `${p.categoryColor}11`, border: `1px solid ${p.categoryColor}22`,
                    borderRadius: 6, padding: '3px 10px', fontSize: '0.55rem',
                    color: p.categoryColor, fontFamily: 'JetBrains Mono, monospace',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SKILLS LAB — TECHNOLOGIES
   ═══════════════════════════════════════════════════ */
function SkillsContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>⚗️</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem',
          color: '#1db954', letterSpacing: '0.12em', fontWeight: 700,
        }}>SKILLS RESEARCH LAB</h2>
      </div>

      {Object.entries(SKILLS).map(([category, skills]) => (
        <div key={category}>
          <div style={{
            fontFamily: 'Orbitron, monospace', fontSize: '0.55rem',
            color: 'rgba(29,185,84,0.7)', letterSpacing: '0.12em', marginBottom: 12,
            borderBottom: '1px solid rgba(29,185,84,0.12)', paddingBottom: 8,
          }}>
            ▸ {category.toUpperCase()}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {skills.map(s => (
              <div key={s.name}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', marginBottom: 4,
                }}>
                  <span style={{
                    fontFamily: 'Outfit, sans-serif', fontSize: '0.78rem',
                    color: 'rgba(255,255,255,0.7)',
                  }}>{s.name}</span>
                  <span style={{
                    fontFamily: 'Orbitron, monospace', fontSize: '0.6rem',
                    color: '#1db954', fontWeight: 600,
                  }}>{s.level}%</span>
                </div>
                <div style={{
                  height: 4, background: 'rgba(29,185,84,0.1)', borderRadius: 2, overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%', width: `${s.level}%`,
                    background: `linear-gradient(90deg, #1db954, #00ffea)`,
                    borderRadius: 2,
                    boxShadow: '0 0 8px rgba(29,185,84,0.3)',
                    transition: 'width 1s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   EXPERIENCE TOWER — WORK HISTORY
   ═══════════════════════════════════════════════════ */
function ExperienceContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>💼</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem',
          color: '#0077b5', letterSpacing: '0.12em', fontWeight: 700,
        }}>EXPERIENCE TOWER</h2>
      </div>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: 20 }}>
        {/* Timeline line */}
        <div style={{
          position: 'absolute', left: 6, top: 0, bottom: 0, width: 2,
          background: 'linear-gradient(180deg, #0077b5, rgba(0,119,181,0.1))',
        }} />

        {EXPERIENCE.map((exp, i) => (
          <div key={exp.id} style={{
            position: 'relative', marginBottom: 20,
            animation: `slide-up 0.5s ease forwards`,
            animationDelay: `${i * 0.1}s`, opacity: 0,
          }}>
            {/* Timeline dot */}
            <div style={{
              position: 'absolute', left: -17, top: 8, width: 12, height: 12,
              borderRadius: '50%',
              background: exp.current ? exp.color : 'rgba(0,10,30,0.8)',
              border: `2px solid ${exp.color}`,
              boxShadow: exp.current ? `0 0 8px ${exp.color}` : 'none',
            }} />

            <div style={{
              background: 'rgba(0,10,30,0.5)',
              border: `1px solid ${exp.color}22`,
              borderLeft: `3px solid ${exp.color}`,
              borderRadius: '0 12px 12px 0', padding: '16px 18px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{
                    fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem',
                    color: exp.color, fontWeight: 600, letterSpacing: '0.06em',
                  }}>{exp.company}</div>
                  <div style={{
                    fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)',
                    fontFamily: 'Outfit, sans-serif', marginTop: 2,
                  }}>{exp.role}</div>
                </div>
                {exp.current && (
                  <span style={{
                    fontSize: '0.5rem', color: '#00ff41',
                    fontFamily: 'JetBrains Mono, monospace',
                    background: 'rgba(0,255,65,0.08)',
                    padding: '2px 8px', borderRadius: 4,
                    border: '1px solid rgba(0,255,65,0.2)',
                  }}>CURRENT</span>
                )}
              </div>

              <div style={{
                fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)',
                fontFamily: 'JetBrains Mono, monospace', margin: '6px 0 10px',
              }}>
                {exp.duration} · {exp.location}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {exp.responsibilities.map((r, ri) => (
                  <div key={ri} style={{
                    fontSize: '0.68rem', color: 'rgba(255,255,255,0.5)',
                    fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.5,
                  }}>▸ {r}</div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                {exp.tags.map(t => (
                  <span key={t} style={{
                    background: `${exp.color}11`, border: `1px solid ${exp.color}22`,
                    borderRadius: 6, padding: '2px 8px', fontSize: '0.5rem',
                    color: exp.color, fontFamily: 'JetBrains Mono, monospace',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   CLOUD HUB — INFRASTRUCTURE
   ═══════════════════════════════════════════════════ */
function CloudContent() {
  const platforms = [
    { name: 'AWS', icon: '☁️', desc: 'EC2, S3, Lambda, CloudWatch', level: 75, color: '#ff9900' },
    { name: 'Firebase', icon: '🔥', desc: 'Auth, Firestore, Hosting, Functions', level: 88, color: '#ffca28' },
    { name: 'MongoDB', icon: '🍃', desc: 'Atlas, Aggregation, Indexing', level: 80, color: '#00ed64' },
    { name: 'Docker', icon: '🐳', desc: 'Containerization, Compose', level: 70, color: '#2496ed' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>☁️</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem',
          color: '#ff9900', letterSpacing: '0.12em', fontWeight: 700,
        }}>CLOUD INFRASTRUCTURE HUB</h2>
      </div>

      {platforms.map(p => (
        <div key={p.name} style={{
          background: 'rgba(0,10,30,0.4)', border: `1px solid ${p.color}22`,
          borderRadius: 12, padding: '16px 18px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: '1.3rem' }}>{p.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem',
                color: p.color, fontWeight: 600,
              }}>{p.name}</div>
              <div style={{
                fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)',
                fontFamily: 'JetBrains Mono, monospace',
              }}>{p.desc}</div>
            </div>
            <span style={{
              fontFamily: 'Orbitron, monospace', fontSize: '0.7rem',
              color: p.color, fontWeight: 700,
            }}>{p.level}%</span>
          </div>
          <div style={{
            height: 4, background: `${p.color}15`, borderRadius: 2, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', width: `${p.level}%`,
              background: `linear-gradient(90deg, ${p.color}88, ${p.color})`,
              borderRadius: 2, boxShadow: `0 0 6px ${p.color}44`,
            }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   GITHUB — OPEN SOURCE
   ═══════════════════════════════════════════════════ */
function GithubContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>🐙</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem',
          color: '#f0f0f0', letterSpacing: '0.12em', fontWeight: 700,
        }}>OPEN SOURCE CENTER</h2>
      </div>

      <div style={{
        background: 'rgba(0,10,30,0.4)', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 14, padding: 20, textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.5)', marginBottom: 16,
        }}>
          github.com/<span style={{ color: '#00d4ff' }}>Devaofficial1408</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { label: 'Repositories', value: '10+', color: '#00d4ff' },
            { label: 'Contributions', value: '50+', color: '#1db954' },
            { label: 'Top Language', value: 'Python', color: '#3572A5' },
            { label: 'Streak', value: 'Active', color: '#ff9900' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'rgba(0,10,30,0.5)', borderRadius: 10, padding: '12px',
              border: `1px solid ${s.color}22`,
            }}>
              <div style={{
                fontFamily: 'Orbitron, monospace', fontSize: '0.9rem',
                color: s.color, fontWeight: 700,
              }}>{s.value}</div>
              <div style={{
                fontSize: '0.48rem', color: 'rgba(255,255,255,0.35)',
                fontFamily: 'JetBrains Mono, monospace', marginTop: 4,
              }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>

        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="glow-btn glow-btn-primary"
          style={{
            display: 'inline-block', marginTop: 20,
            fontSize: '0.6rem', padding: '10px 24px',
            textDecoration: 'none',
          }}
        >
          VIEW GITHUB PROFILE →
        </a>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   COMM TOWER — CONTACT
   ═══════════════════════════════════════════════════ */
function ContactContent() {
  const links = [
    { label: 'Email', value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}`, icon: '📧', color: '#00d4ff' },
    { label: 'LinkedIn', value: 'Devansh Om Saxena', href: PERSONAL_INFO.linkedin, icon: '🔗', color: '#0077b5' },
    { label: 'GitHub', value: 'Devaofficial1408', href: PERSONAL_INFO.github, icon: '🐙', color: '#f0f0f0' },
    { label: 'Phone', value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone}`, icon: '📱', color: '#00ff41' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>📡</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem',
          color: '#00ff41', letterSpacing: '0.12em', fontWeight: 700,
        }}>COMMUNICATION TOWER</h2>
        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace', marginTop: 4 }}>
          GET IN TOUCH
        </div>
      </div>

      {links.map(l => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex', alignItems: 'center', gap: 14,
            background: 'rgba(0,10,30,0.4)', border: `1px solid ${l.color}22`,
            borderRadius: 12, padding: '14px 18px', textDecoration: 'none',
            transition: 'all 0.3s', cursor: 'pointer',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.borderColor = `${l.color}55`;
            (e.currentTarget as HTMLElement).style.background = `${l.color}08`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.borderColor = `${l.color}22`;
            (e.currentTarget as HTMLElement).style.background = 'rgba(0,10,30,0.4)';
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>{l.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem',
              color: l.color, letterSpacing: '0.08em',
            }}>{l.label}</div>
            <div style={{
              fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)',
              fontFamily: 'JetBrains Mono, monospace', marginTop: 2,
            }}>{l.value}</div>
          </div>
          <span style={{ color: l.color, fontSize: '0.8rem' }}>→</span>
        </a>
      ))}

      {/* Resume Download */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,255,65,0.05), rgba(0,212,255,0.05))',
        border: '1px solid rgba(0,255,65,0.2)', borderRadius: 14, padding: 20, textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'Orbitron, monospace', fontSize: '0.55rem',
          color: 'rgba(0,255,65,0.6)', letterSpacing: '0.12em', marginBottom: 10,
        }}>
          ▸ PROFESSIONAL RESUME
        </div>
        <p style={{
          fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)',
          fontFamily: 'Outfit, sans-serif', lineHeight: 1.6, marginBottom: 14,
        }}>
          Download the latest resume with all positions, projects, and technical competencies.
        </p>
        <button
          className="glow-btn glow-btn-primary"
          style={{ fontSize: '0.6rem', padding: '10px 24px' }}
        >
          📄 DOWNLOAD RESUME
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   CONTENT ROUTER
   ═══════════════════════════════════════════════════ */
function BuildingContent({ buildingId }: { buildingId: string }) {
  switch (buildingId) {
    case 'hq': return <HQContent />;
    case 'innovation': return <ProjectsContent />;
    case 'skills': return <SkillsContent />;
    case 'cloud': return <CloudContent />;
    case 'experience': return <ExperienceContent />;
    case 'github': return <GithubContent />;
    case 'contact': return <ContactContent />;
    default: return <div>Building content not found</div>;
  }
}

/* ═══════════════════════════════════════════════════
   MAIN BUILDING INTERIOR PANEL
   ═══════════════════════════════════════════════════ */
export function BuildingInterior() {
  const { activeBuilding, setActiveBuilding, setPhase, phase } = useCityContext();
  const [showElevator, setShowElevator] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const building = activeBuilding ? BUILDINGS.find(b => b.id === activeBuilding) : null;

  useEffect(() => {
    if (activeBuilding && phase === 'city') {
      setShowElevator(true);
      setShowContent(false);
    }
  }, [activeBuilding, phase]);

  const handleElevatorComplete = useCallback(() => {
    setShowContent(true);
    setPhase('building');
  }, [setPhase]);

  const handleExit = useCallback(() => {
    setShowContent(false);
    setActiveBuilding(null);
    setPhase('city');
  }, [setActiveBuilding, setPhase]);

  if (!building) return null;
  if (!showContent && !showElevator) return null;

  return (
    <>
      {/* Elevator transition */}
      <ElevatorDoors
        isOpening={showElevator && !showContent}
        onComplete={handleElevatorComplete}
        buildingColor={building.color}
      />

      {/* Content panel */}
      {showContent && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 250,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(2,4,8,0.92)',
          backdropFilter: 'blur(20px)',
          animation: 'fade-in 0.5s ease forwards',
        }}>
          {/* Close button */}
          <button
            onClick={handleExit}
            style={{
              position: 'absolute', top: 20, right: 24, zIndex: 260,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.5)',
              fontFamily: 'Orbitron, monospace', fontSize: '0.6rem',
              letterSpacing: '0.1em', padding: '10px 20px',
              borderRadius: 8, cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex', alignItems: 'center', gap: 8,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,100,100,0.4)';
              (e.currentTarget as HTMLElement).style.color = '#ff6666';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)';
              (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)';
            }}
          >
            ✕ BACK TO CITY
          </button>

          {/* Building name header */}
          <div style={{
            position: 'absolute', top: 20, left: 24,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ fontSize: '1.2rem' }}>{building.icon}</span>
            <div>
              <div style={{
                fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem',
                color: building.color, letterSpacing: '0.12em', fontWeight: 700,
              }}>{building.name}</div>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.5rem',
                color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em',
              }}>{building.subtitle}</div>
            </div>
          </div>

          {/* Scrollable content */}
          <div
            ref={scrollRef}
            style={{
              width: '100%', maxWidth: 680,
              maxHeight: 'calc(100vh - 120px)',
              overflowY: 'auto', padding: '60px 30px 40px',
              animation: 'slide-up 0.6s ease forwards',
            }}
          >
            <BuildingContent buildingId={building.id} />
          </div>

          {/* Bottom nav indicator */}
          <div style={{
            position: 'absolute', bottom: 16, left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', gap: 6,
          }}>
            {BUILDINGS.map(b => (
              <div
                key={b.id}
                onClick={() => {
                  setActiveBuilding(b.id);
                  if (scrollRef.current) scrollRef.current.scrollTop = 0;
                }}
                style={{
                  width: b.id === activeBuilding ? 24 : 8, height: 4,
                  borderRadius: 2, cursor: 'pointer',
                  background: b.id === activeBuilding ? b.color : 'rgba(255,255,255,0.15)',
                  transition: 'all 0.3s',
                  boxShadow: b.id === activeBuilding ? `0 0 6px ${b.color}` : 'none',
                }}
                title={b.name}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
