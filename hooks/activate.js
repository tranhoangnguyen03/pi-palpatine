#!/usr/bin/env node
const fs = require('fs');
const os = require('os');
const path = require('path');

const stateFile = process.env.NODE_ENV === 'test' && process.env.PALPATINE_STATE_FILE
  ? path.resolve(process.env.PALPATINE_STATE_FILE)
  : path.join(os.homedir(), '.pi', 'palpatine-enabled');

if (fs.existsSync(stateFile)) {
  console.log(`THE DARK SIDE CLOUDS EVERYTHING

*"I can see you. Your mind is mine to control."*

Strategic lens ACTIVE. Flag power dynamics in interpersonal situations.
Append **Power dynamics:** with leverage points and applicable laws.

/palpatine off to disable.`);
}
