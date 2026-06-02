/**
 * Shared Type Definitions for Build-In System
 */

export interface CareerRole {
  id: string;
  name: string;
  title: string;
  category: 'engineering' | 'data-ai' | 'product-design' | 'security';
  icon: string; // Lucide icon name
  description: string;
  salaryRange: { min: string; max: string; median: string };
  demandLevel: 'Very High' | 'High' | 'Moderate';
  futureRelevance: number; // 0-100 score
  aiImpact: {
    automationRisk: number; // 0-100 score
    augmentationPotential: number; // 0-100 score
    brief: string;
    affectedTasks: string[];
    aiSkillsRequired: string[];
  };
  entryReadiness: {
    difficulty: 'Entry' | 'Intermediate' | 'Advanced';
    monthsNeeded: number;
    prerequisites: string[];
  };
  coreSkills: string[];
  futureSkills: string[];
  basicTools: string[];
  roadmaps: {
    title: string;
    duration: string;
    steps: {
      phase: string;
      title: string;
      topics: string[];
      resourceSuggestion: string;
    }[];
  };
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level: 'Must-Learn' | 'Future-Ready' | 'AI-Augmented';
    importance: 'Critical' | 'High' | 'Medium';
    description: string;
  }[];
}

export interface FutureJob {
  id: string;
  title: string;
  field: string;
  horizonYears: number; // e.g., 2-3 years, 5 years
  demandGrowth: string; // percentage
  description: string;
  essentialSkills: string[];
  relevanceReason: string;
}

export interface AITool {
  id: string;
  name: string;
  category: 'text' | 'image' | 'code' | 'automation';
  tagline: string;
  description: string;
  targetProfessionals: string[];
  useCase: string;
  efficiencyGain: string;
}

export interface MarketInsight {
  key: string;
  title: string;
  value: string;
  description: string;
  trend: 'up' | 'down' | 'stable';
}
