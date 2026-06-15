import fs from 'fs';
import path from 'path';

const componentsDir = path.join(process.cwd(), 'src', 'components');
const files = [
  'ChapterZero.tsx', 'ChapterOne.tsx', 'ChapterTwo.tsx', 'ChapterThree.tsx',
  'ChaptersRest.tsx', 'PixChapters.tsx', 'PhishingChapters.tsx',
  'PrivacyChapters.tsx', 'AIChapters.tsx', 'EmergencyChapters.tsx'
];

const index = [];

let currentCourseId = 1;
// This is a naive extraction script, we will just use regex to extract visible text or we can just read the files and put their entire raw content (stripped of tags) into the index.

const extractText = (content) => {
  return content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
};

const regexes = [
  { courseId: 1, match: /export const Chapter([a-zA-Z]+)(?:Pix|Phishing)?/g }
];

console.log("Not going to fully automate since it's hard to map variables to course/module ids perfectly.");
