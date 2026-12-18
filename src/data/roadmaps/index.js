// src/data/roadmaps/index.js

import { dataScientistRoadmap } from './data-scientist';
import { mlEngineerRoadmap } from './ml-engineer';
import { dataAnalystRoadmap } from './data-analyst';
import { devopsEngineerRoadmap } from './devops-engineer';
import { pythonDeveloperRoadmap } from './python-developer';
import { genaiDeveloperRoadmap } from './genai-developer';
import { agenticaiDeveloperRoadmap } from './agenticai-developer';
import { sdeRoadmap } from './sde.js'; 

export const ROADMAPS = [
  dataScientistRoadmap,
  mlEngineerRoadmap,
  dataAnalystRoadmap,
  devopsEngineerRoadmap,
  pythonDeveloperRoadmap,
  genaiDeveloperRoadmap,
  agenticaiDeveloperRoadmap, sdeRoadmap,
];

// relatedTools ids → the page that tool lives on. Ids with no page are skipped.
const TOOL_LINKS = {
  codePlayground: { name: 'Code Playground', url: '/playground' },
  codeExplainer: { name: 'Code Explainer', url: '/tools/code-explainer' },
  documentSummarizer: { name: 'Document Summarizer', url: '/tools/document-summarizer' },
  researchSummarizer: { name: 'Research Summarizer', url: '/tools/research-summarizer' },
  mcqGenerator: { name: 'MCQ Generator', url: '/tools/mcq-generator' },
  mockInterview: { name: 'Mock Interview', url: '/tools/mock-interview' },
  resumeAnalyzer: { name: 'Resume Analyzer', url: '/tools/resume-analyzer' },
  csvVisualizer: { name: 'CSV Visualizer', url: '/tools/csv-visualizer' },
  sqlSchemaVisualizer: { name: 'SQL Schema Visualizer', url: '/tools/sql-schema-visualizer' },
};

export function getRoadmapToolLinks(roadmap) {
  return (roadmap?.relatedTools || []).map((id) => TOOL_LINKS[id]).filter(Boolean);
}

export function getRoadmapBySlug(slug) {
  return ROADMAPS.find(r => r.slug === slug) || null;
}

export function getAllRoadmapSlugs() {
  return ROADMAPS.map(r => r.slug);
}

export function getTopicById(roadmap, topicId) {
  for (const phase of roadmap.phases) {
    const topic = phase.topics.find(t => t.id === topicId);
    if (topic) return { ...topic, phaseId: phase.phaseId, phaseTitle: phase.title, phaseIcon: phase.icon };
  }
  return null;
}

export function getAllTopicIds(roadmap) {
  const ids = [];
  for (const phase of roadmap.phases) {
    for (const topic of phase.topics) {
      ids.push(topic.id);
    }
  }
  return ids;
}
