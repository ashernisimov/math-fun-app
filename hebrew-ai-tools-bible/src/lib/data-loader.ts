import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
import { Tool, Deal, RawTool, Plan } from './types';

const dataDir = path.join(process.cwd(), 'src', 'data');

// Helper function to process string fields into the correct types
const processRawTool = (rawTool: RawTool): Tool => {
  const parseStringArray = (str: string) => str ? str.split(';').map(item => item.trim()) : [];
  const parseBoolean = (str: string) => str?.toLowerCase() === 'true';

  let plans: Plan[] = [];
  try {
    // Attempt to parse the JSON string for plans
    const parsedPlans = JSON.parse(rawTool.plans);
    if (Array.isArray(parsedPlans)) {
      plans = parsedPlans;
    }
  } catch (error) {
    console.error(`Error parsing plans for tool: ${rawTool.name}`, error);
    // Leave plans as an empty array if parsing fails
  }

  return {
    ...rawTool,
    categories: parseStringArray(rawTool.categories),
    use_cases_he: parseStringArray(rawTool.use_cases_he),
    key_features: parseStringArray(rawTool.key_features),
    plans: plans,
    languages_ui: parseStringArray(rawTool.languages_ui),
    pros_he: parseStringArray(rawTool.pros_he),
    cons_he: parseStringArray(rawTool.cons_he),
    alternatives: parseStringArray(rawTool.alternatives),
    tutorials: parseStringArray(rawTool.tutorials),
    tags: parseStringArray(rawTool.tags),
    screenshots: parseStringArray(rawTool.screenshots),
    source_notes: parseStringArray(rawTool.source_notes),
    free_tier: parseBoolean(rawTool.free_tier),
    api_available: parseBoolean(rawTool.api_available),
    open_source: parseBoolean(rawTool.open_source),
    has_signup_deal: parseBoolean(rawTool.has_signup_deal),
    trial_days: parseInt(rawTool.trial_days, 10) || 0,
    curated_score: parseInt(rawTool.curated_score, 10) || 0,
    pricing_model: rawTool.pricing_model as Tool['pricing_model'],
  };
};

export const getAllTools = (): Tool[] => {
  const csvFilePath = path.join(dataDir, 'tools.csv');
  const csvFileContent = fs.readFileSync(csvFilePath, 'utf8');

  const parsed = Papa.parse<RawTool>(csvFileContent, {
    header: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length) {
    console.error("Errors parsing tools.csv:", parsed.errors);
    return [];
  }

  return parsed.data.map(processRawTool);
};

export const getToolBySlug = (slug: string): Tool | undefined => {
  return getAllTools().find(tool => tool.slug === slug);
};

export const getAllDeals = (): Deal[] => {
  const csvFilePath = path.join(dataDir, 'deals.csv');
  const csvFileContent = fs.readFileSync(csvFilePath, 'utf8');

  const parsed = Papa.parse<Deal>(csvFileContent, {
    header: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length) {
    console.error("Errors parsing deals.csv:", parsed.errors);
    return [];
  }

  // Basic type casting, can be improved with validation
  return parsed.data.map(deal => ({
    ...deal,
    type: deal.type as Deal['type'],
  }));
};
