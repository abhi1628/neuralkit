// src/pages/RoadmapDetail.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { getRoadmapBySlug, getRoadmapToolLinks } from '../data/roadmaps';
import { trackEvent, copyToClipboard } from '../utils';
import { useState, useEffect, useCallback } from 'react';
import RoadmapGraph from '../components/RoadmapGraph';
import RoadmapAssessment from '../components/RoadmapAssessment';

export default function RoadmapDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ac = isDark ? '#3cc5ad' : '#0d6e63';
  
  const bgPrimary = isDark ? '#141413' : '#ffffff';
  const bgSecondary = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)';
  const textPrimary = isDark ? '#ffffff' : '#1a1a1a';
  const textSecondary = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.65)';
  const textMuted = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)';
  const textFaint = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.4)';
  const borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)';
  
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [skippedTopics, setSkippedTopics] = useState([]);
  const [hoursSaved, setHoursSaved] = useState(0);
  const [assessmentDone, setAssessmentDone] = useState(false);
  const [highlightedTopic, setHighlightedTopic] = useState(null);
  const [showAssessment, setShowAssessment] = useState(true);
  
  const roadmap = getRoadmapBySlug(slug);

  // Keep the tab title right when arriving here by in-app navigation (the static page already sets it).
  useEffect(() => {
    if (roadmap) document.title = `${roadmap.seoTitle || `${roadmap.title}: Free Step-by-Step Learning Path`} | ZeroAPI`;
  }, [roadmap]);

  useEffect(() => {
    const saved = localStorage.getItem(`roadmap-progress-${slug}`);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCompletedTopics(data.completed || []);
        setSkippedTopics(data.skipped || []);
        setHoursSaved(data.hoursSaved || 0);
        setAssessmentDone(data.assessmentDone || false);
        setShowAssessment(!data.assessmentDone);
      } catch (e) {
        console.error('Failed to load progress', e);
      }
    }
  }, [slug]);

  const saveProgress = useCallback((updates) => {
    const data = {
      completed: updates.completedTopics ?? completedTopics,
      skipped: updates.skippedTopics ?? skippedTopics,
      hoursSaved: updates.hoursSaved ?? hoursSaved,
      assessmentDone: updates.assessmentDone ?? assessmentDone
    };
    localStorage.setItem(`roadmap-progress-${slug}`, JSON.stringify(data));
  }, [slug, completedTopics, skippedTopics, hoursSaved, assessmentDone]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    if (lightboxOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen]);

  if (!roadmap) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: bgPrimary, 
        padding: '120px 32px', 
        textAlign: 'center',
        color: textPrimary
      }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🔍</div>
        <h2 style={{ fontFamily: "'IBM Plex Sans',sans-serif", color: textPrimary }}>Roadmap Not Found</h2>
        <button 
          onClick={() => navigate('/roadmaps')} 
          style={{ 
            marginTop: '20px', 
            background: ac, 
            border: 'none', 
            borderRadius: '10px', 
            padding: '10px 24px', 
            color: '#fff', 
            fontWeight: 700, 
            cursor: 'pointer' 
          }}
        >
          ← All Roadmaps
        </button>
      </div>
    );
  }

  const handleDownloadImage = () => {
    const link = document.createElement('a');
    link.href = roadmap.image;
    link.download = `${roadmap.slug}-roadmap.${(roadmap.image.split('.').pop() || 'webp')}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    trackEvent('roadmap_download', { roadmap: slug, format: 'image' });
  };

  const handleCopyMarkdown = () => {
    const text = generateRoadmapText(roadmap, completedTopics, skippedTopics);
    copyToClipboard(text, setCopied);
    trackEvent('roadmap_copy', { roadmap: slug, format: 'markdown' });
  };

  const openLightbox = () => {
    setLightboxOpen(true);
    trackEvent('roadmap_lightbox_open', { roadmap: slug });
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const toggleTopicComplete = (topicId) => {
    const newCompleted = completedTopics.includes(topicId)
      ? completedTopics.filter(id => id !== topicId)
      : [...completedTopics, topicId];
    setCompletedTopics(newCompleted);
    saveProgress({ completedTopics: newCompleted });
    trackEvent('roadmap_topic_toggle', { roadmap: slug, topic: topicId, completed: !completedTopics.includes(topicId) });
  };

  const handleAssessmentComplete = (skipped, savedHours) => {
    setSkippedTopics(skipped);
    setHoursSaved(savedHours);
    setAssessmentDone(true);
    setShowAssessment(false);
    saveProgress({ skippedTopics: skipped, hoursSaved: savedHours, assessmentDone: true });
    trackEvent('roadmap_assessment_done', { roadmap: slug, skipped: skipped.length, hoursSaved: savedHours });
  };

  const handleGraphTopicClick = (topicId) => {
    setHighlightedTopic(topicId);
    const element = document.getElementById(`topic-${topicId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.style.transition = 'background 0.5s ease';
      element.style.background = isDark ? 'rgba(60,197,173,0.12)' : 'rgba(13,110,99,0.08)';
      setTimeout(() => {
        element.style.background = 'transparent';
      }, 2000);
    }
  };

  const isTopicSkipped = (topicId) => skippedTopics.includes(topicId);
  const adjustedHours = roadmap.estimatedHours - hoursSaved;

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: bgPrimary, 
      color: textPrimary, 
      fontFamily: "'IBM Plex Sans', sans-serif" 
    }}>
      
      {/* Hero / Header */}
      <div style={{ padding: '100px 32px 40px', maxWidth: '900px', margin: '0 auto' }}>
        <button 
          onClick={() => navigate('/roadmaps')}
          style={{ 
            background: isDark ? 'rgba(60,197,173,0.1)' : 'rgba(13,110,99,0.07)', 
            border: `1px solid ${isDark ? 'rgba(60,197,173,0.25)' : 'rgba(13,110,99,0.2)'}`, 
            borderRadius: '8px', 
            color: ac, 
            fontSize: '0.82rem', 
            cursor: 'pointer', 
            fontFamily: "'IBM Plex Mono',monospace", 
            marginBottom: '36px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px', 
            padding: '8px 16px', 
            fontWeight: 600 
          }}
        >
          ← All Roadmaps
        </button>
        
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>{roadmap.icon}</span>
          <div style={{ 
            fontFamily: "'IBM Plex Mono',monospace", 
            fontSize: '0.7rem', 
            color: ac, 
            letterSpacing: '0.15em', 
            textTransform: 'uppercase', 
            marginBottom: '8px' 
          }}>
            {roadmap.category} Roadmap
          </div>
          <h1 style={{ 
  fontFamily: "'IBM Plex Sans',sans-serif", 
  fontSize: roadmap.title.length > 35 ? 'clamp(1.4rem, 3.5vw, 2.2rem)' : 'clamp(1.8rem, 4vw, 2.8rem)', 
  fontWeight: 800, 
  letterSpacing: '-0.02em', 
  color: textPrimary, 
  margin: '0',
  lineHeight: 1.15,
  wordBreak: 'break-word'
}}>
  {roadmap.title}
</h1>
        </div>
        
        <p style={{ 
          color: textSecondary, 
          fontSize: '1rem', 
          lineHeight: 1.8, 
          maxWidth: '700px',
          textAlign: 'center', 
          margin: '0 auto'  
        }}>
          {roadmap.description}
        </p>

        {(roadmap.intro?.length > 0 || roadmap.audience || roadmap.prerequisites || roadmap.leftOut) && (
          <div style={{ maxWidth: '700px', margin: '28px auto 0' }}>
            {(roadmap.intro || []).map((para, i) => (
              <p key={i} style={{ color: textSecondary, fontSize: '0.95rem', lineHeight: 1.8, margin: '0 0 14px' }}>{para}</p>
            ))}
            {(roadmap.audience || roadmap.prerequisites || roadmap.leftOut) && (
              <dl style={{
                margin: '18px 0 0', padding: '16px 20px', background: bgSecondary,
                border: `1px solid ${borderColor}`, borderRadius: '12px', fontSize: '0.88rem', lineHeight: 1.7
              }}>
                {[['Who it is for', roadmap.audience], ['Before you start', roadmap.prerequisites], ['What we left out, and why', roadmap.leftOut]]
                  .filter(([, v]) => v)
                  .map(([label, value]) => (
                    <div key={label} style={{ marginBottom: '10px' }}>
                      <dt style={{ fontWeight: 700, color: textPrimary }}>{label}</dt>
                      <dd style={{ margin: 0, color: textSecondary }}>{value}</dd>
                    </div>
                  ))}
              </dl>
            )}
            {roadmap.updated && (
              <p style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.7rem', color: textFaint, margin: '12px 0 0' }}>
                Updated {new Date(`${roadmap.updated}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · By Prof. Abhishek Singh
              </p>
            )}
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ 
            fontFamily: "'IBM Plex Mono',monospace", 
            fontSize: '0.72rem', 
            color: textMuted, 
            background: bgSecondary, 
            padding: '4px 12px', 
            borderRadius: '6px' 
          }}>
            ⏱ {adjustedHours}+ hours{hoursSaved > 0 && <span style={{ color: '#22c55e' }}> (saved {hoursSaved}h)</span>}
          </span>
          <span style={{ 
            fontFamily: "'IBM Plex Mono',monospace", 
            fontSize: '0.72rem', 
            color: textMuted, 
            background: bgSecondary, 
            padding: '4px 12px', 
            borderRadius: '6px' 
          }}>
            📊 {roadmap.difficulty}
          </span>
          {completedTopics.length > 0 && (
            <span style={{ 
              fontFamily: "'IBM Plex Mono',monospace", 
              fontSize: '0.72rem', 
              color: ac, 
              background: isDark ? 'rgba(60,197,173,0.12)' : 'rgba(13,110,99,0.08)', 
              padding: '4px 12px', 
              borderRadius: '6px' 
            }}>
              ✓ {completedTopics.length} completed
            </span>
          )}
        </div>
      </div>

      {/* Assessment Section */}
      {showAssessment && roadmap.assessment && roadmap.assessment.length > 0 && (
        <div style={{ padding: '0 32px', maxWidth: '900px', margin: '0 auto' }}>
          <RoadmapAssessment 
            roadmap={roadmap} 
            onComplete={handleAssessmentComplete}
          />
        </div>
      )}

      {/* Toggle assessment visibility */}
      {assessmentDone && (
        <div style={{ padding: '0 32px', maxWidth: '900px', margin: '0 auto 20px' }}>
          <button
            onClick={() => setShowAssessment(!showAssessment)}
            style={{
              background: 'transparent',
              border: `1px solid ${borderColor}`,
              borderRadius: '8px',
              padding: '8px 16px',
              color: textMuted,
              fontSize: '0.75rem',
              cursor: 'pointer',
              fontFamily: "'IBM Plex Mono',monospace"
            }}
          >
            {showAssessment ? 'Hide Assessment' : 'Retake Skill Assessment'}
          </button>
          {showAssessment && (
            <RoadmapAssessment 
              roadmap={roadmap} 
              onComplete={handleAssessmentComplete}
            />
          )}
        </div>
      )}

      {/* Interactive Knowledge Graph */}
      <div style={{ padding: '0 32px 40px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ 
          fontFamily: "'IBM Plex Mono',monospace", 
          fontSize: '0.7rem', 
          color: ac, 
          letterSpacing: '0.2em', 
          textTransform: 'uppercase', 
          marginBottom: '16px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px' 
        }}>
          Knowledge Graph
          <span style={{ 
            fontSize: '0.6rem', 
            color: textFaint, 
            textTransform: 'none', 
            letterSpacing: 'normal' 
          }}>
            — Click nodes, zoom, pan
          </span>
        </div>
        <RoadmapGraph 
          key={roadmap.slug}
          roadmap={roadmap}
          completedTopics={completedTopics}
          onTopicClick={handleGraphTopicClick}
          highlightedTopic={highlightedTopic}
        />
      </div>

      {/* Roadmap Image with Lightbox */}
      <div style={{ padding: '0 32px 40px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{
          background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
          border: `1px solid ${borderColor}`,
          borderRadius: '16px',
          padding: '16px',
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'border-color 0.2s ease'
        }}
        onClick={openLightbox}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = ac;
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = borderColor;
        }}
        >
          <img 
            src={roadmap.image} 
            alt={roadmap.imageAlt}
            loading="lazy"
            style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block', pointerEvents: 'none' }}
          />
          <div style={{ 
            textAlign: 'center', 
            marginTop: '10px', 
            fontSize: '0.7rem', 
            color: textFaint, 
            fontFamily: "'IBM Plex Mono',monospace" 
          }}>
            Click to enlarge — Save or share
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      {lightboxOpen && (
        <div 
          onClick={closeLightbox}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1000,
            background: 'rgba(0,0,0,0.88)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            animation: 'fadeIn 0.2s ease'
          }}
        >
          <button
            onClick={closeLightbox}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              color: '#fff',
              fontSize: '1.2rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1001,
              transition: 'background 0.2s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
          >
            ✕
          </button>

          <div 
            onClick={e => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '90vh',
              animation: 'scaleIn 0.25s ease'
            }}
          >
            <img 
              src={roadmap.image} 
              alt={roadmap.imageAlt}
              style={{ 
                maxWidth: '100%', 
                maxHeight: '90vh',
                width: 'auto',
                height: 'auto',
                borderRadius: '12px',
                boxShadow: '0 25px 80px rgba(0,0,0,0.5)',
                display: 'block'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '-36px',
              left: '0',
              right: '0',
              textAlign: 'center',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.75rem',
              fontFamily: "'IBM Plex Mono',monospace"
            }}>
              Click outside or press Escape to close
            </div>
          </div>
        </div>
      )}

      {/* Theory / Phases */}
      <div style={{ padding: '0 32px 60px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ 
          fontFamily: "'IBM Plex Mono',monospace", 
          fontSize: '0.7rem', 
          color: ac, 
          letterSpacing: '0.2em', 
          textTransform: 'uppercase', 
          marginBottom: '28px' 
        }}>
          Detailed Learning Path
        </div>
        
        {roadmap.phases.map((phase, index) => {
          const phaseSkipped = phase.topics.every(t => isTopicSkipped(t.id));
          const phaseCompleted = phase.topics.every(t => completedTopics.includes(t.id));
          
          return (
            <div key={index} style={{ 
              marginBottom: '36px',
              opacity: phaseSkipped ? 0.4 : 1,
              transition: 'opacity 0.3s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.4rem' }}>{phase.icon}</span>
                <h2 style={{ 
                  fontFamily: "'IBM Plex Sans',sans-serif", 
                  fontWeight: 700, 
                  fontSize: '1.15rem', 
                  color: textPrimary, 
                  margin: 0 
                }}>
                  {phase.title}
                </h2>
                {phase.duration && (
                  <span style={{
                    fontSize: '0.68rem', color: textMuted, fontFamily: "'IBM Plex Mono',monospace",
                    background: bgSecondary, padding: '2px 8px', borderRadius: '6px', whiteSpace: 'nowrap'
                  }}>
                    {phase.duration}
                  </span>
                )}
                {phaseCompleted && (
                  <span style={{ fontSize: '0.7rem', color: '#22c55e', fontFamily: "'IBM Plex Mono',monospace" }}>
                    ✓ Done
                  </span>
                )}
                {phaseSkipped && !phaseCompleted && (
                  <span style={{ 
                    fontSize: '0.7rem', 
                    color: textFaint, 
                    fontFamily: "'IBM Plex Mono',monospace" 
                  }}>
                    (Skipped based on assessment)
                  </span>
                )}
              </div>
              
              <div style={{ 
                paddingLeft: '8px', 
                borderLeft: `2px solid ${isDark ? 'rgba(60,197,173,0.25)' : 'rgba(13,110,99,0.2)'}`, 
                marginLeft: '18px'
              }}>
                {phase.why && (
                  <p style={{ color: textSecondary, fontSize: '0.9rem', lineHeight: 1.75, margin: '0 0 8px', paddingLeft: '8px' }}>
                    {phase.why}
                  </p>
                )}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px' }}>
                  {phase.topics.map((topic, i) => {
                    const completed = completedTopics.includes(topic.id);
                    const skipped = isTopicSkipped(topic.id);
                    
                    return (
                      <li 
                        key={i} 
                        id={`topic-${topic.id}`}
                        style={{ 
                          padding: '10px 0', 
                          color: skipped ? textFaint : (isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.75)'),
                          fontSize: '0.9rem',
                          lineHeight: 1.6,
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          textDecoration: skipped ? 'line-through' : 'none',
                          borderRadius: '6px',
                          paddingLeft: '8px',
                          marginLeft: '-8px',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        {/* Checkbox */}
                        <button
                          onClick={() => !skipped && toggleTopicComplete(topic.id)}
                          disabled={skipped}
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '5px',
                            border: `2px solid ${completed ? ac : skipped ? (isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)') : ac}`,
                            background: completed ? ac : 'transparent',
                            cursor: skipped ? 'not-allowed' : 'pointer',
                            flexShrink: 0,
                            marginTop: '2px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 0
                          }}
                        >
                          {completed && <span style={{ color: '#fff', fontSize: '12px' }}>✓</span>}
                        </button>
                        
                        <span style={{ color: ac, flexShrink: 0, marginTop: '2px', opacity: skipped ? 0.3 : 1 }}>▸</span>
                        <span style={{ flex: 1 }}>
                          {topic.name}
                          {skipped && (
                            <span style={{ 
                              fontSize: '0.65rem', 
                              color: textFaint,
                              marginLeft: '8px',
                              fontFamily: "'IBM Plex Mono',monospace"
                            }}>
                              [skipped — you already know this]
                            </span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                
                {phase.resources.length > 0 && !phaseSkipped && (
                  <div style={{ marginTop: '8px' }}>
                    <div style={{ 
                      fontSize: '0.68rem', 
                      color: textMuted, 
                      fontFamily: "'IBM Plex Mono',monospace", 
                      marginBottom: '8px' 
                    }}>
                      RESOURCES
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {phase.resources.map((res, i) => (
                        <a 
                          key={i}
                          href={res.url}
                          {...(/^https?:/.test(res.url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          onClick={() => trackEvent('roadmap_resource_click', { roadmap: slug, resource: res.name })}
                          style={{
                            fontSize: '0.78rem',
                            color: ac,
                            textDecoration: 'none',
                            background: isDark ? 'rgba(60,197,173,0.1)' : 'rgba(13,110,99,0.06)',
                            padding: '4px 12px',
                            borderRadius: '6px',
                            border: `1px solid ${isDark ? 'rgba(60,197,173,0.2)' : 'rgba(13,110,99,0.12)'}`
                          }}
                        >
                          {res.name}{/^https?:/.test(res.url) ? ' ↗' : ' →'}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {phase.project && !phaseSkipped && (
                  <div style={{
                    marginTop: '14px', padding: '12px 16px', borderRadius: '10px',
                    background: isDark ? 'rgba(60,197,173,0.06)' : 'rgba(13,110,99,0.04)',
                    border: `1px solid ${isDark ? 'rgba(60,197,173,0.18)' : 'rgba(13,110,99,0.12)'}`
                  }}>
                    <div style={{ fontSize: '0.68rem', color: ac, fontFamily: "'IBM Plex Mono',monospace", marginBottom: '4px', letterSpacing: '0.08em' }}>
                      BUILD THIS
                    </div>
                    <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.7, color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.75)' }}>
                      {phase.project}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Soft Skills */}
        {roadmap.softSkills && roadmap.softSkills.length > 0 && (
          <div style={{ 
            marginTop: '40px', 
            paddingTop: '32px', 
            borderTop: `1px solid ${borderColor}` 
          }}>
            <div style={{ 
              fontFamily: "'IBM Plex Mono',monospace", 
              fontSize: '0.7rem', 
              color: ac, 
              letterSpacing: '0.2em', 
              textTransform: 'uppercase', 
              marginBottom: '20px' 
            }}>
              Continuous Skills
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {roadmap.softSkills.map((skill, i) => (
                <span key={i} style={{
                  fontSize: '0.82rem',
                  color: isDark ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.7)',
                  background: bgSecondary,
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: `1px solid ${borderColor}`
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related Tools */}
        {getRoadmapToolLinks(roadmap).length > 0 && (
          <div style={{ 
            marginTop: '40px', 
            padding: '24px', 
            background: isDark ? 'rgba(60,197,173,0.06)' : 'rgba(13,110,99,0.04)', 
            borderRadius: '14px', 
            border: `1px solid ${isDark ? 'rgba(60,197,173,0.15)' : 'rgba(13,110,99,0.1)'}` 
          }}>
            <div style={{ 
              fontFamily: "'IBM Plex Mono',monospace", 
              fontSize: '0.7rem', 
              color: ac, 
              letterSpacing: '0.15em', 
              textTransform: 'uppercase', 
              marginBottom: '14px' 
            }}>
              Practice With ZeroAPI Tools
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {getRoadmapToolLinks(roadmap).map(tool => (
                <a
                  key={tool.url}
                  href={tool.url}
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent('roadmap_tool_click', { roadmap: slug, tool: tool.name });
                    navigate(tool.url);
                  }}
                  style={{
                    border: `1px solid ${ac}`,
                    borderRadius: '8px',
                    padding: '8px 16px',
                    color: ac,
                    fontSize: '0.82rem',
                    textDecoration: 'none',
                    fontFamily: "'IBM Plex Mono',monospace"
                  }}
                >
                  {tool.name} →
                </a>
              ))}
            </div>
          </div>
        )}

        {/* FAQ */}
        {roadmap.faq?.length > 0 && (
          <div style={{ marginTop: '40px', paddingTop: '32px', borderTop: `1px solid ${borderColor}` }}>
            <h2 style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 700, fontSize: '1.25rem', color: textPrimary, margin: '0 0 16px' }}>
              Frequently asked questions
            </h2>
            {roadmap.faq.map((item, i) => (
              <details key={i} style={{ borderBottom: `1px solid ${borderColor}`, padding: '12px 0' }}>
                <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem', color: textPrimary, lineHeight: 1.5 }}>
                  {item.q}
                </summary>
                <p style={{ margin: '10px 0 4px', color: textSecondary, fontSize: '0.9rem', lineHeight: 1.75 }}>{item.a}</p>
              </details>
            ))}
          </div>
        )}

        {/* Related reading */}
        {roadmap.related?.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.7rem', color: ac, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
              Keep Reading
            </div>
            <ul style={{ margin: 0, paddingLeft: '18px', lineHeight: 1.9 }}>
              {roadmap.related.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    onClick={(e) => { e.preventDefault(); navigate(link.url); window.scrollTo(0, 0); }}
                    style={{ color: ac, fontSize: '0.9rem' }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Download Section */}
      <div style={{ padding: '0 32px 80px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
          border: `1px solid ${borderColor}`,
          borderRadius: '16px',
          padding: '28px',
          textAlign: 'center'
        }}>
          <div style={{ 
            fontFamily: "'IBM Plex Mono',monospace", 
            fontSize: '0.7rem', 
            color: ac, 
            letterSpacing: '0.15em', 
            textTransform: 'uppercase', 
            marginBottom: '16px' 
          }}>
            Save For Later
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={handleDownloadImage}
              style={{
                background: `${ac}`,
                border: 'none',
                borderRadius: '10px',
                padding: '12px 28px',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontFamily: "'IBM Plex Mono',monospace"
              }}
            >
              ⬇ Download Image
            </button>
            <button
              onClick={handleCopyMarkdown}
              style={{
                background: 'transparent',
                border: `1px solid ${ac}`,
                borderRadius: '10px',
                padding: '12px 28px',
                color: ac,
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontFamily: "'IBM Plex Mono',monospace"
              }}
            >
              {copied ? '✓ Copied!' : '📋 Copy Text'}
            </button>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.92); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// Helper to generate plain text for PDF/clipboard
function generateRoadmapText(roadmap, completedTopics, skippedTopics) {
  let text = `${roadmap.title}\n`;
  text += `${'='.repeat(roadmap.title.length)}\n\n`;
  text += `${roadmap.description}\n\n`;
  text += `Estimated Time: ${roadmap.estimatedHours}+ hours\n`;
  text += `Difficulty: ${roadmap.difficulty}\n\n`;
  
  text += `LEARNING PATH\n`;
  text += `${'-'.repeat(40)}\n\n`;
  
  roadmap.phases.forEach((phase) => {
    const phaseSkipped = phase.topics.every(t => skippedTopics.includes(t.id));
    if (phaseSkipped) {
      text += `${phase.icon} ${phase.title} [SKIPPED — already known]\n\n`;
      return;
    }
    
    text += `${phase.icon} ${phase.title}${phase.duration ? ` (${phase.duration})` : ''}\n`;
    text += `${'-'.repeat(phase.title.length + 4)}\n`;
    phase.topics.forEach(topic => {
      const status = completedTopics.includes(topic.id) ? '[✓]' : skippedTopics.includes(topic.id) ? '[SKIP]' : '[ ]';
      text += `  ${status} ${topic.name}\n`;
    });
    if (phase.resources.length > 0) {
      text += `\n  Resources:\n`;
      phase.resources.forEach(res => {
        const url = /^https?:/.test(res.url) ? res.url : `https://zeroapi.in${res.url}`;
        text += `    → ${res.name}: ${url}\n`;
      });
    }
    if (phase.project) text += `\n  Project: ${phase.project}\n`;
    text += `\n`;
  });
  
  if (roadmap.softSkills?.length > 0) {
    text += `CONTINUOUS SKILLS\n`;
    text += `${'-'.repeat(40)}\n`;
    roadmap.softSkills.forEach(skill => text += `  • ${skill}\n`);
    text += `\n`;
  }
  
  text += `\nGenerated by ZeroAPI.in — Free AI Tools & Roadmaps\n`;
  return text;
}
