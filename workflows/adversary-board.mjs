export const meta = {
  name: 'palpatine_adversary_board',
  description: 'Model multiple players as self-interested actors, then synthesize the board.'
};

import workflowUtils from '../lib/workflow-utils.js';

export default async function run(options = globalThis.args || {}) {
  const workflowAgent = options.agent || globalThis.agent;
  const workflowParallel = options.parallel || globalThis.parallel;
  if (typeof workflowAgent !== 'function' || typeof workflowParallel !== 'function') {
    throw new Error('palpatine_adversary_board requires agent and parallel workflow functions');
  }
  return workflowUtils.runAdversaryBoard(
    { agent: workflowAgent, parallel: workflowParallel },
    options?.situation || options?.objective || String(options || ''),
    options
  );
}
