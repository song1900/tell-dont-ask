#!/usr/bin/env node
// Prints the rules as hook context. Claude Code drops SubagentStart context
// unless it arrives as hookSpecificOutput JSON, so both events use that shape.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const event = process.argv[2] || 'SessionStart';
if (event === 'SubagentStart') {
  // A fork inherits the session's context, rules included, so it needs no second copy.
  let input = {};
  try { input = JSON.parse(readFileSync(0, 'utf8')); } catch {}
  if (input.agent_type === 'fork') process.exit(0);
}

const skill = readFileSync(join(__dirname, '..', 'skills', 'tell-dont-ask', 'SKILL.md'), 'utf8');
const rules = skill.replace(/^---[\s\S]*?---\s*/, '');

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: event, additionalContext: rules },
}));
