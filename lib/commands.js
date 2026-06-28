const COMMANDS = [
  {
    name: 'palpatine',
    aliases: [],
    description: 'Strategic diagnosis and action plan. Use: /palpatine <situation>, /palpatine on|off',
    directAnswer: false
  },
  {
    name: 'palpatine:defense',
    aliases: ['defense'],
    description: 'Detect manipulation patterns and counter-moves.',
    directAnswer: false
  },
  {
    name: 'palpatine:wargame',
    aliases: ['wargame'],
    description: 'Simulate adversarial scenarios turn by turn.',
    directAnswer: false
  },
  {
    name: 'palpatine:adversary',
    aliases: ['adversary'],
    description: 'Model stakeholders and synthesize the board. Executes only when Pi provides a trusted workflow runtime.',
    directAnswer: false
  },
  {
    name: 'palpatine:unlimited-power',
    aliases: ['unlimited-power'],
    description: 'Bounded recursive orchestration with a verifiable done-condition. Executes only when Pi provides a trusted workflow runtime.',
    directAnswer: false
  },
  {
    name: 'palpatine:laws',
    aliases: ['laws'],
    description: 'Search or list the 48 Laws of Power index.',
    directAnswer: true
  },
  {
    name: 'palpatine:war',
    aliases: ['war'],
    description: 'Search or list the 33 Strategies of War index.',
    directAnswer: true
  },
  {
    name: 'palpatine:seduce',
    aliases: ['seduce'],
    description: 'Search seduction types and steps index.',
    directAnswer: true
  }
];

function slashName(command) {
  return `/${command.name}`;
}

function slashCommands() {
  return COMMANDS.map(slashName);
}

function findCommand(head) {
  const normalized = String(head || '').replace(/^\//, '');
  return COMMANDS.find(command => command.name === normalized || command.aliases.includes(normalized));
}

module.exports = { COMMANDS, slashName, slashCommands, findCommand };
