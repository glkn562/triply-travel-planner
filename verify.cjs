const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync(`${__dirname}/index.html`, 'utf8');
for (const text of ['Plan my trip', 'Your living itinerary', 'addActivity', 'budgetRange']) assert(html.includes(text), `Missing ${text}`);
console.log('Static planner checks passed.');
