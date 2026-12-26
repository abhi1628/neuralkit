// src/components/RoadmapAssessment.jsx
import { useState } from 'react';
import { useTheme } from '../ThemeContext';
import { trackEvent } from '../utils';

export default function RoadmapAssessment({ roadmap, onComplete }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ac = isDark ? '#34d399' : '#047857';
  
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = roadmap.assessment || [];
  
  if (questions.length === 0) {
    onComplete?.([]);
    return null;
  }

  const handleAnswer = (questionId, knowsIt) => {
    const newAnswers = { ...answers, [questionId]: knowsIt };
    setAnswers(newAnswers);
    
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResults(true);
      calculateResults(newAnswers);
    }
  };

  const calculateResults = (finalAnswers) => {
    const topicsToSkip = new Set();
    let hoursSaved = 0;
    
    questions.forEach(q => {
      if (finalAnswers[q.id]) {
        q.skipIfYes.forEach(topicId => topicsToSkip.add(topicId));
        hoursSaved += q.estimatedHoursSaved;
      }
    });
    
    const skipList = Array.from(topicsToSkip);
    trackEvent('roadmap_assessment_complete', { 
      roadmap: roadmap.slug, 
      skipped: skipList.length, 
      hoursSaved 
    });
    
    onComplete?.(skipList, hoursSaved);
  };

  const reset = () => {
    setCurrentQ(0);
    setAnswers({});
    setShowResults(false);
  };

  const progress = ((currentQ) / questions.length) * 100;

  if (showResults) {
    const skippedCount = Object.values(answers).filter(Boolean).length;
    const totalHoursSaved = questions.reduce((sum, q) => answers[q.id] ? sum + q.estimatedHoursSaved : sum, 0);
    const skippedTopics = new Set();
    questions.forEach(q => {
      if (answers[q.id]) q.skipIfYes.forEach(t => skippedTopics.add(t));
    });

    return (
      <div style={{
        background: 'var(--accent-light)',
        border: `1px solid var(--border-strong)`,
        borderRadius: '4px',
        padding: '28px',
        textAlign: 'center',
        marginBottom: '32px'
      }}>
        <h3 style={{ fontFamily: 'inherit', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Your Personalized Path Ready
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
          Based on your experience, we've tailored this roadmap for you.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '20px' }}>
          <div style={{
            background: 'var(--bg-tertiary)',
            borderRadius: '4px',
            padding: '16px 24px',
            minWidth: '120px'
          }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: ac, fontFamily: 'inherit' }}>
              {skippedTopics.size}
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontFamily: 'inherit', marginTop: '4px' }}>
              Topics Skipped
            </div>
          </div>
          <div style={{
            background: 'var(--bg-tertiary)',
            borderRadius: '4px',
            padding: '16px 24px',
            minWidth: '120px'
          }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--success)', fontFamily: 'inherit' }}>
              {totalHoursSaved}h
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontFamily: 'inherit', marginTop: '4px' }}>
              Hours Saved
            </div>
          </div>
          <div style={{
            background: 'var(--bg-tertiary)',
            borderRadius: '4px',
            padding: '16px 24px',
            minWidth: '120px'
          }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'inherit' }}>
              {roadmap.estimatedHours - totalHoursSaved}h
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontFamily: 'inherit', marginTop: '4px' }}>
              Your Estimate
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => onComplete?.(Array.from(skippedTopics), totalHoursSaved)}
            style={{
              background: 'var(--shelf)',
              border: 'none',
              borderRadius: '4px',
              padding: '12px 28px',
              color: 'var(--bg-primary)',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              fontFamily: 'inherit'
            }}
          >
            View My Roadmap
          </button>
          <button
            onClick={reset}
            style={{
              background: 'transparent',
              border: `1px solid ${ac}`,
              borderRadius: '4px',
              padding: '12px 24px',
              color: ac,
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              fontFamily: 'inherit'
            }}
          >
            Retake Assessment
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div style={{
      background: 'var(--accent-light)',
      border: `1px solid var(--border-strong)`,
      borderRadius: '4px',
      padding: '28px',
      marginBottom: '32px'
    }}>
      {/* Progress bar */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.82rem', fontFamily: 'inherit', color: ac, textTransform: 'none', letterSpacing: 0 }}>
            Skill Assessment
          </span>
          <span style={{ fontSize: '0.82rem', fontFamily: 'inherit', color: 'var(--text-muted)' }}>
            {currentQ + 1} / {questions.length}
          </span>
        </div>
        <div style={{ width: '100%', height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: ac, borderRadius: '2px', transition: 'width 0.3s ease' }}></div>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', fontFamily: 'inherit', marginBottom: '12px' }}>
          Question {currentQ + 1}
        </div>
        <h3 style={{ fontFamily: 'inherit', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.5 }}>
          {q.question}
        </h3>
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          onClick={() => handleAnswer(q.id, true)}
          style={{
            flex: 1,
            minWidth: '140px',
            background: isDark ? 'rgba(34,197,94,0.1)' : 'rgba(34,197,94,0.08)',
            border: `1px solid ${isDark ? 'rgba(34,197,94,0.3)' : 'rgba(34,197,94,0.25)'}`,
            borderRadius: '4px',
            padding: '16px 20px',
            color: 'var(--success)',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = isDark ? 'rgba(34,197,94,0.2)' : 'rgba(34,197,94,0.15)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = isDark ? 'rgba(34,197,94,0.1)' : 'rgba(34,197,94,0.08)';
          }}
        >
          Yes, I know this
        </button>
        <button
          onClick={() => handleAnswer(q.id, false)}
          style={{
            flex: 1,
            minWidth: '140px',
            background: 'var(--bg-secondary)',
            border: `1px solid var(--border-medium)`,
            borderRadius: '4px',
            padding: '16px 20px',
            color: 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--bg-tertiary)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--bg-secondary)';
          }}
        >
          No, teach me
        </button>
      </div>

      {currentQ > 0 && (
        <button
          onClick={() => setCurrentQ(currentQ - 1)}
          style={{
            marginTop: '16px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            fontSize: '0.86rem',
            cursor: 'pointer',
            fontFamily: 'inherit'
          }}
        >
          Back
        </button>
      )}
    </div>
  );
}
