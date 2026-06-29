export const meta = {
  name: 'palpatine_unlimited_power',
  description: 'Bounded recursive wave orchestrator with verifiable stop condition.'
};

import workflowUtils from '../lib/workflow-utils.js';

export default async function run(options = globalThis.args || {}) {
  const workflowAgent = options.agent || globalThis.agent;
  const workflowParallel = options.parallel || globalThis.parallel;
  if (typeof workflowAgent !== 'function' || typeof workflowParallel !== 'function') {
    throw new Error('palpatine_unlimited_power requires agent and parallel workflow functions');
  }
  return workflowUtils.runUnlimitedPower(
    { agent: workflowAgent, parallel: workflowParallel },
    options?.objective || String(options || ''),
    options
  );
}
