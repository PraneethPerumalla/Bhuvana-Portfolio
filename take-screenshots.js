const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const profiles = [
    { name: 'leetcode', url: 'https://leetcode.com/u/imanapriya2005/', file: 'leetcode-screenshot.png' },
    { name: 'gfg', url: 'https://www.geeksforgeeks.org/profile/imanapricadj', file: 'gfg-screenshot.png' },
    { name: 'coding_ninjas', url: 'https://www.naukri.com/code360/profile/e00d9cad-d57f-485c-9afe-68b2daabb479', file: 'coding-ninjas-screenshot.png' }
];

async function capture() {
  console.log("Launching browser...");
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  for (const profile of profiles) {
    console.log(`Navigating to ${profile.url}...`);
    try {
      await page.goto(profile.url, { waitUntil: 'networkidle2', timeout: 30000 });
      // wait a bit extra for dynamic content
      await new Promise(r => setTimeout(r, 5000));
      const outPath = path.join(__dirname, 'public', 'assets', profile.file);
      await page.screenshot({ path: outPath, fullPage: false });
      console.log(`Saved screenshot to ${outPath}`);
    } catch(err) {
      console.error(`Failed to screenshot ${profile.name}: ${err.message}`);
    }
  }

  await browser.close();
  console.log("Done.");
}

capture();
