// src/components/RoadmapGraph.jsx
import { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../ThemeContext';

// Short node label: the part before a colon (e.g. "Tool calling: JSON schemas…" → "Tool calling");
// otherwise the whole name, which wrapLabel trims to two lines.
function shortLabel(name) {
  const s = String(name).split(/\s[—–]\s/)[0].trim();
  const colon = s.indexOf(':');
  if (colon >= 3 && colon <= 45) return s.slice(0, colon).trim();
  return s;
}

// Word-wrap into at most `maxLines` lines of about `maxChars`, ending with … if cut.
function wrapLabel(text, maxChars, maxLines = 2) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const next = line ? `${line} ${w}` : w;
    if (next.length <= maxChars || !line) { line = next; continue; }
    lines.push(line);
    line = w;
    if (lines.length === maxLines) { line = ''; lines[maxLines - 1] += '…'; break; }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines.map((l) => (l.length > maxChars + 1 ? `${l.slice(0, maxChars - 1)}…` : l));
}

const COMPACT_BREAKPOINT = 760;
const COLLAPSED_HEIGHT = 640;

export default function RoadmapGraph({ roadmap, completedTopics = [], onTopicClick, highlightedTopic = null }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ac = isDark ? '#3cc5ad' : '#0d6e63';
  
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [expanded, setExpanded] = useState(false);

  // Measure the container so phones get a readable layout instead of a shrunken desktop one.
  const [containerWidth, setContainerWidth] = useState(1100);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const update = () => setContainerWidth(el.clientWidth || 1100);
    update();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const compact = containerWidth < COMPACT_BREAKPOINT;

  const nodes = [];
  const nodeMap = {};
  const phaseBands = [];
  let SVG_WIDTH;
  let SVG_HEIGHT;
  let NODE_RADIUS;
  let labelFont;

  if (compact) {
    // Phone: draw at 1:1 scale. Each phase gets a heading row, then its topics in a 2- or 3-column grid.
    SVG_WIDTH = Math.max(280, containerWidth);
    NODE_RADIUS = 15;
    labelFont = 11;
    const cols = SVG_WIDTH >= 480 ? 3 : 2;
    const cellW = SVG_WIDTH / cols;
    const maxChars = Math.max(14, Math.min(24, Math.floor(cellW / 6.4)));
    const HEADER_H = 30;
    const CELL_H = 86;
    let cursor = 12;
    roadmap.phases.forEach((phase, phaseIndex) => {
      phaseBands.push({ y: cursor + 16, sepY: cursor, phase, phaseIndex });
      const n = phase.topics.length;
      const rows = Math.ceil(n / cols);
      phase.topics.forEach((topic, i) => {
        const row = Math.floor(i / cols);
        const inRow = row === rows - 1 ? n - row * cols : cols;
        const col = i % cols;
        const rowOffset = (SVG_WIDTH - inRow * cellW) / 2;
        const node = {
          id: topic.id,
          x: rowOffset + (col + 0.5) * cellW,
          y: cursor + HEADER_H + row * CELL_H + NODE_RADIUS + 4,
          lines: wrapLabel(shortLabel(topic.name), maxChars),
          label: shortLabel(topic.name),
          fullLabel: topic.name,
          phaseId: phase.phaseId,
          phaseIndex,
          phaseTitle: phase.title,
          icon: phase.icon,
        };
        nodes.push(node);
        nodeMap[topic.id] = node;
      });
      cursor += HEADER_H + rows * CELL_H + 8;
    });
    SVG_HEIGHT = cursor + 4;
  } else {
    // Desktop: one row per phase, phase label on the left. Height grows with the number of phases.
    SVG_WIDTH = 1100;
    NODE_RADIUS = 20;
    labelFont = 12;
    const PHASE_HEIGHT = 100;
    const TOP_MARGIN = 40;
    const LEFT_MARGIN = 215;
    const RIGHT_MARGIN = 85;
    const usableWidth = SVG_WIDTH - LEFT_MARGIN - RIGHT_MARGIN;
    roadmap.phases.forEach((phase, phaseIndex) => {
      const y = TOP_MARGIN + phaseIndex * PHASE_HEIGHT;
      phaseBands.push({ y, sepY: y + PHASE_HEIGHT / 2, phase, phaseIndex });
      const n = phase.topics.length;
      const gap = n > 1 ? usableWidth / (n - 1) : 0;
      const maxChars = n > 1 ? Math.max(14, Math.min(26, Math.floor(gap / 7.4))) : 26;
      phase.topics.forEach((topic, i) => {
        const node = {
          id: topic.id,
          x: n === 1 ? LEFT_MARGIN + usableWidth / 2 : LEFT_MARGIN + i * gap,
          y,
          lines: wrapLabel(shortLabel(topic.name), maxChars),
          label: shortLabel(topic.name),
          fullLabel: topic.name,
          phaseId: phase.phaseId,
          phaseIndex,
          phaseTitle: phase.title,
          icon: phase.icon,
        };
        nodes.push(node);
        nodeMap[topic.id] = node;
      });
    });
    SVG_HEIGHT = TOP_MARGIN + roadmap.phases.length * PHASE_HEIGHT;
  }

  // Build edges
  const edges = [];
  if (roadmap.dependencies) {
    roadmap.dependencies.forEach(dep => {
      const fromNode = nodeMap[dep.from];
      const toNode = nodeMap[dep.to];
      if (fromNode && toNode) {
        edges.push({
          from: fromNode,
          to: toNode,
          label: dep.label || 'required for'
        });
      }
    });
  }

  const isUnlocked = (nodeId) => {
    const prereqs = edges.filter(e => e.to.id === nodeId);
    if (prereqs.length === 0) return true;
    return prereqs.every(e => completedTopics.includes(e.from.id));
  };

  const isCompleted = (nodeId) => completedTopics.includes(nodeId);

  // Handle mouse events
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(z => Math.max(0.3, Math.min(2.5, z * delta)));
  }, []);

  const handleMouseDown = useCallback((e) => {
    if (e.target.tagName === 'circle' || e.target.tagName === 'text') return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  }, [pan]);

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
    if (hoveredNode) {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setTooltipPos({ 
          x: e.clientX - rect.left, 
          y: e.clientY - rect.top 
        });
      }
    }
  }, [isDragging, dragStart, hoveredNode]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setExpanded(false);
  };

  // The page renders this component with key={roadmap.slug}, so zoom, pan and expansion reset per roadmap.

  // Edge as a gentle curve from the bottom of one node to the top of the next (straight within a row).
  const getEdgePath = (from, to) => {
    const r = NODE_RADIUS + 3;
    if (Math.abs(to.y - from.y) < 1) {
      const dir = Math.sign(to.x - from.x) || 1;
      return `M ${from.x + dir * r} ${from.y} L ${to.x - dir * (r + 6)} ${to.y}`;
    }
    const down = to.y > from.y ? 1 : -1;
    const sx = from.x;
    const sy = from.y + down * r;
    const ex = to.x;
    const ey = to.y - down * (r + 6);
    const my = (sy + ey) / 2;
    return `M ${sx} ${sy} C ${sx} ${my}, ${ex} ${my}, ${ex} ${ey}`;
  };

  const getTooltipContent = (nodeId) => {
    const node = nodeMap[nodeId];
    if (!node) return null;
    
    const prereqs = edges.filter(e => e.to.id === nodeId).map(e => ({
      label: e.from.label,
      completed: completedTopics.includes(e.from.id)
    }));
    const unlocks = edges.filter(e => e.from.id === nodeId).map(e => e.to.label);
    
    return {
      title: node.fullLabel,
      phase: node.phaseTitle,
      status: isCompleted(nodeId) ? '✓ Completed' : isUnlocked(nodeId) ? '◉ Ready to learn' : '○ Locked',
      prereqs,
      unlocks
    };
  };

  return (
    <div 
      ref={containerRef}
      style={{ 
        position: 'relative', 
        width: '100%', 
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden', 
        borderRadius: '16px', 
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.15)'}`,
        background: isDark ? '#0f0f14' : '#f5f5f8'
      }}
    >
      {/* Top Bar - Controls & Progress */}
      <div style={{ 
        position: 'relative', 
        zIndex: 10, 
        flex: '0 0 auto',
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 16px',
        background: isDark ? 'rgba(15,15,20,0.95)' : 'rgba(245,245,248,0.98)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ 
            fontSize: '0.65rem', 
            fontFamily: "'IBM Plex Mono',monospace", 
            color: ac,
            fontWeight: 600
          }}>
            {completedTopics.length} / {nodes.length} done
          </span>
          <div style={{ 
            width: '100px', 
            height: '4px', 
            background: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)', 
            borderRadius: '2px', 
            overflow: 'hidden' 
          }}>
            <div style={{ 
              width: `${nodes.length > 0 ? (completedTopics.length / nodes.length) * 100 : 0}%`, 
              height: '100%', 
              background: ac, 
              borderRadius: '2px', 
              transition: 'width 0.3s ease' 
            }}></div>
          </div>
        </div>

        {!compact && <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{ 
            fontSize: '0.6rem', 
            color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)', 
            fontFamily: "'IBM Plex Mono',monospace", 
            marginRight: '4px' 
          }}>
            {Math.round(zoom * 100)}%
          </span>
          <button onClick={() => setZoom(z => Math.min(2.5, z * 1.2))} style={{ 
            width: '26px', 
            height: '26px', 
            borderRadius: '6px', 
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`, 
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.9)', 
            color: isDark ? '#fff' : '#1a1a1a', 
            cursor: 'pointer', 
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>+</button>
          <button onClick={() => setZoom(z => Math.max(0.3, z * 0.8))} style={{ 
            width: '26px', 
            height: '26px', 
            borderRadius: '6px', 
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`, 
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.9)', 
            color: isDark ? '#fff' : '#1a1a1a', 
            cursor: 'pointer', 
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>−</button>
          <button onClick={resetView} style={{ 
            width: '26px', 
            height: '26px', 
            borderRadius: '6px', 
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`, 
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.9)', 
            color: isDark ? '#fff' : '#1a1a1a', 
            cursor: 'pointer', 
            fontSize: '0.7rem',
            fontFamily: "'IBM Plex Mono',monospace",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>⟲</button>
        </div>}
      </div>

      <div style={{
        position: 'relative',
        flex: '0 0 auto',
        maxHeight: compact && !expanded ? `${COLLAPSED_HEIGHT}px` : 'none',
        overflow: 'hidden'
      }}>
      <svg
        ref={svgRef}
        width="100%"
        height={compact ? SVG_HEIGHT : Math.round(Math.min(960, Math.max(360, SVG_HEIGHT * (containerWidth / SVG_WIDTH))))}
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        preserveAspectRatio="xMidYMin meet"
        role="img"
        aria-label={`${roadmap.title}: topics and how they connect`}
        style={{ 
          display: 'block',
          flex: '0 0 auto',
          cursor: compact ? 'default' : isDragging ? 'grabbing' : 'grab',
          touchAction: compact ? 'auto' : 'none'
        }}
        onWheel={compact ? undefined : handleWheel}
        onMouseDown={compact ? undefined : handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { handleMouseUp(); setHoveredNode(null); }}
      >
        <defs>
          {/* Arrow marker for active edges */}
          <marker 
            id="arrow-active" 
            markerWidth="10" 
            markerHeight="10" 
            refX="9" 
            refY="5" 
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,10 L9,5 z" fill={ac} />
          </marker>
          {/* Arrow marker for dim edges */}
          <marker 
            id="arrow-dim" 
            markerWidth="8" 
            markerHeight="8" 
            refX="7" 
            refY="4" 
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,8 L7,4 z" fill={isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.25)'} />
          </marker>
        </defs>

        <g transform={compact ? undefined : `translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
          {/* Phase labels: left column on desktop, a heading row above each phase on phones */}
          {phaseBands.map(({ y, sepY, phase, phaseIndex }) => {
            const [num, ...rest] = phase.title.split(':');
            const short = num.replace('Phase ', 'P');
            const name = rest.join(':').trim();
            return (
              <g key={`phase-label-${phaseIndex}`}>
                {compact ? (
                  <>
                    {phaseIndex > 0 && (
                      <line x1="8" y1={sepY} x2={SVG_WIDTH - 8} y2={sepY}
                        stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'} strokeWidth="1" />
                    )}
                    <text x="12" y={y} fill={ac} fontSize="11" fontFamily="'IBM Plex Mono', monospace" fontWeight="600">
                      {`${phase.icon} ${short}${name ? ` · ${name.length > 34 ? `${name.slice(0, 33)}…` : name}` : ''}`}
                    </text>
                  </>
                ) : (
                  <>
                    <text x="14" y={y + 4} fill={isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)'}
                      fontSize="12.5" fontFamily="'IBM Plex Mono', monospace" fontWeight="600">
                      {`${phase.icon} ${short}`}
                    </text>
                    {name && wrapLabel(name, 17, 2).map((line, li) => (
                      <text key={li} x="14" y={y + 21 + li * 13} fill={isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)'}
                        fontSize="10.5" fontFamily="'IBM Plex Sans', sans-serif">
                        {line}
                      </text>
                    ))}
                    {phaseIndex < roadmap.phases.length - 1 && (
                      <line x1="10" y1={sepY} x2={SVG_WIDTH - 10} y2={sepY}
                        stroke={isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'} strokeWidth="1" strokeDasharray="4,4" />
                    )}
                  </>
                )}
              </g>
            );
          })}

          {/* Edges - drawn BEFORE nodes so they appear behind */}
          {edges.map((edge, i) => {
            const isActive = completedTopics.includes(edge.from.id) && 
              (completedTopics.includes(edge.to.id) || isUnlocked(edge.to.id));
            const touchesHover = hoveredNode && (edge.from.id === hoveredNode || edge.to.id === hoveredNode);
            const strong = isActive || touchesHover;
            // On phones, lines between rows run through the labels, so only same-row links are drawn
            // (completed paths still light up). Tapping a topic jumps to it in the list below.
            if (compact && !strong && Math.abs(edge.from.y - edge.to.y) > 1) return null;
            return (
              <path
                key={`edge-${i}`}
                d={getEdgePath(edge.from, edge.to)}
                fill="none"
                stroke={strong ? ac : isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}
                strokeWidth={strong ? 2 : 1.2}
                strokeDasharray={edge.label === 'helps with' ? '4,3' : 'none'}
                markerEnd={strong ? 'url(#arrow-active)' : 'url(#arrow-dim)'}
                opacity={strong ? 1 : compact ? 0.45 : 0.6}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map(node => {
            const completed = isCompleted(node.id);
            const unlocked = isUnlocked(node.id);
            const locked = !completed && !unlocked;
            const isHighlighted = highlightedTopic === node.id;
            const isHovered = hoveredNode === node.id;
            
            return (
              <g
                key={node.id}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  onTopicClick?.(node.id, node.phaseId);
                }}
                style={{ cursor: 'pointer' }}
              >
                {/* Highlight ring */}
                {isHighlighted && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={NODE_RADIUS + 8}
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="2.5"
                    opacity="0.6"
                  >
                    <animate 
                      attributeName="r" 
                      values={`${NODE_RADIUS + 6};${NODE_RADIUS + 12};${NODE_RADIUS + 6}`} 
                      dur="1.5s" 
                      repeatCount="indefinite" 
                    />
                    <animate 
                      attributeName="opacity" 
                      values="0.7;0.2;0.7" 
                      dur="1.5s" 
                      repeatCount="indefinite" 
                    />
                  </circle>
                )}
                
                {/* Hover ring */}
                {isHovered && !isHighlighted && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={NODE_RADIUS + 5}
                    fill="none"
                    stroke={ac}
                    strokeWidth="2"
                    opacity={isDark ? 0.5 : 0.6}
                  />
                )}
                
                {/* Main circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={NODE_RADIUS}
                  fill={completed 
                    ? (isDark ? 'rgba(60,197,173,0.25)' : 'rgba(13,110,99,0.15)') 
                    : unlocked 
                      ? (isDark ? 'rgba(60,197,173,0.12)' : 'rgba(13,110,99,0.1)')
                      : (isDark ? 'rgba(45,45,55,0.95)' : 'rgba(255,255,255,1)')
                  }
                  stroke={completed 
                    ? ac 
                    : unlocked 
                      ? (isDark ? 'rgba(60,197,173,0.8)' : 'rgba(13,110,99,0.8)')
                      : (isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.25)')
                  }
                  strokeWidth={completed ? 3 : isHovered ? 2.5 : 2}
                />
                
                {/* Inner status indicator */}
                {completed && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={NODE_RADIUS - 7}
                    fill={ac}
                    opacity="0.7"
                  />
                )}
                
                {/* Center icon/text */}
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fill={completed 
                    ? '#fff' 
                    : locked 
                      ? (isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.35)')
                      : (isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.75)')
                  }
                  fontSize={completed ? '14' : locked ? '13' : '12'}
                  fontWeight={completed ? 'bold' : 'normal'}
                >
                  {completed ? '✓' : locked ? '🔒' : '○'}
                </text>
                
                {/* Label below node */}
                {node.lines.map((line, li) => (
                  <text
                    key={li}
                    x={node.x}
                    y={node.y + NODE_RADIUS + 14 + li * (labelFont + 3)}
                    textAnchor="middle"
                    fill={isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.8)'}
                    fontSize={labelFont}
                    fontFamily="'IBM Plex Sans', sans-serif"
                    fontWeight="500"
                  >
                    {line}
                  </text>
                ))}
                <title>{node.fullLabel}</title>
              </g>
            );
          })}
        </g>
      </svg>
      {compact && !expanded && SVG_HEIGHT > COLLAPSED_HEIGHT && (
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, height: '120px',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '14px',
          background: `linear-gradient(to bottom, rgba(0,0,0,0), ${isDark ? '#0f0f14' : '#f5f5f8'} 70%)`
        }}>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            style={{
              border: `1px solid ${ac}`, borderRadius: '8px', padding: '8px 16px', background: 'transparent',
              color: ac, fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.78rem', cursor: 'pointer'
            }}
          >
            Show all {roadmap.phases.length} phases ↓
          </button>
        </div>
      )}
      </div>

      {/* Bottom Info Bar */}
      <div style={{ 
        position: 'relative', 
        zIndex: 10,
        flex: '0 0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px 14px',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 14px',
        background: isDark ? 'rgba(15,15,20,0.95)' : 'rgba(245,245,248,0.98)',
        backdropFilter: 'blur(10px)',
        borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`
      }}>
        {/* Legend */}
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <span style={{ 
            fontSize: '0.6rem', 
            fontFamily: "'IBM Plex Mono',monospace", 
            color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.55)', 
            textTransform: 'uppercase', 
            letterSpacing: '0.08em' 
          }}>
            Legend
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ 
              width: '10px', 
              height: '10px', 
              borderRadius: '50%', 
              background: ac,
              display: 'inline-block' 
            }}></span>
            <span style={{ 
              fontSize: '0.72rem', 
              color: isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.75)',
              fontWeight: 500
            }}>Done</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ 
              width: '10px', 
              height: '10px', 
              borderRadius: '50%', 
              background: isDark ? 'rgba(60,197,173,0.7)' : 'rgba(13,110,99,0.7)',
              display: 'inline-block' 
            }}></span>
            <span style={{ 
              fontSize: '0.72rem', 
              color: isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.75)',
              fontWeight: 500
            }}>Ready</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ 
              width: '10px', 
              height: '10px', 
              borderRadius: '50%', 
              background: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.3)',
              display: 'inline-block' 
            }}></span>
            <span style={{ 
              fontSize: '0.72rem', 
              color: isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.75)',
              fontWeight: 500
            }}>Locked</span>
          </div>
        </div>

        {/* Hint */}
        <span style={{ 
          fontSize: '0.62rem', 
          color: isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)', 
          fontFamily: "'IBM Plex Mono',monospace" 
        }}>
          {compact ? 'Tap a topic to jump to it' : 'Scroll to zoom · Drag to pan · Click nodes'}
        </span>
      </div>

      {/* Tooltip */}
      {hoveredNode && !compact && (() => {
        const content = getTooltipContent(hoveredNode);
        if (!content) return null;
        
        const tooltipWidth = 240;
        let left = tooltipPos.x + 16;
        let top = tooltipPos.y - 10;
        
        if (left + tooltipWidth > containerWidth) {
          left = tooltipPos.x - tooltipWidth - 16;
        }
        
        return (
          <div style={{
            position: 'absolute',
            left: Math.max(10, left),
            top: Math.max(50, top),
            background: isDark ? 'rgba(25,25,35,0.98)' : 'rgba(255,255,255,0.98)',
            border: `1px solid ${isDark ? 'rgba(60,197,173,0.3)' : 'rgba(13,110,99,0.25)'}`,
            borderRadius: '12px',
            padding: '14px 16px',
            width: `${tooltipWidth}px`,
            boxShadow: isDark ? '0 12px 40px rgba(0,0,0,0.5)' : '0 12px 40px rgba(0,0,0,0.15)',
            backdropFilter: 'blur(12px)',
            zIndex: 30,
            pointerEvents: 'none'
          }}>
            <div style={{ 
              fontFamily: "'IBM Plex Sans',sans-serif", 
              fontWeight: 700, 
              fontSize: '0.88rem', 
              color: isDark ? '#fff' : '#1a1a1a', 
              marginBottom: '3px',
              lineHeight: 1.3
            }}>
              {content.title.split('—')[0]}
            </div>
            <div style={{ 
              fontSize: '0.68rem', 
              color: ac, 
              fontFamily: "'IBM Plex Mono',monospace", 
              marginBottom: '10px' 
            }}>
              {content.phase}
            </div>
            
            <div style={{ 
              fontSize: '0.75rem', 
              color: isCompleted(hoveredNode) ? '#22c55e' : isUnlocked(hoveredNode) ? ac : isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)', 
              marginBottom: '10px', 
              fontWeight: 600, 
              fontFamily: "'IBM Plex Mono',monospace" 
            }}>
              {content.status}
            </div>
            
            {content.prereqs.length > 0 && content.prereqs[0].label !== 'None (foundation topic)' && (
              <div style={{ marginBottom: '6px' }}>
                <div style={{ 
                  fontSize: '0.62rem', 
                  color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)', 
                  fontWeight: 600,
                  marginBottom: '3px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Prerequisites
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {content.prereqs.slice(0, 3).map((p, i) => (
                    <span key={i} style={{
                      fontSize: '0.68rem',
                      color: p.completed ? '#22c55e' : isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
                      background: p.completed ? (isDark ? 'rgba(34,197,94,0.12)' : 'rgba(34,197,94,0.1)') : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'),
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontFamily: "'IBM Plex Mono',monospace"
                    }}>
                      {p.completed ? '✓ ' : ''}{p.label}
                    </span>
                  ))}
                  {content.prereqs.length > 3 && (
                    <span style={{ fontSize: '0.68rem', color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>
                      +{content.prereqs.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}
            
            {content.unlocks.length > 0 && content.unlocks[0] !== 'End of path' && (
              <div>
                <div style={{ 
                  fontSize: '0.62rem', 
                  color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)', 
                  fontWeight: 600,
                  marginBottom: '3px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Unlocks
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {content.unlocks.slice(0, 3).map((u, i) => (
                    <span key={i} style={{
                      fontSize: '0.68rem',
                      color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
                      background: isDark ? 'rgba(60,197,173,0.1)' : 'rgba(13,110,99,0.08)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontFamily: "'IBM Plex Mono',monospace"
                    }}>
                      {u}
                    </span>
                  ))}
                  {content.unlocks.length > 3 && (
                    <span style={{ fontSize: '0.68rem', color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>
                      +{content.unlocks.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}
            
            <div style={{ 
              marginTop: '10px', 
              fontSize: '0.62rem', 
              color: ac, 
              fontFamily: "'IBM Plex Mono',monospace",
              opacity: 0.8
            }}>
              Click to view in list →
            </div>
          </div>
        );
      })()}
    </div>
  );
}
