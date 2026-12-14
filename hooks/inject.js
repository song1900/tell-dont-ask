#!/usr/bin/env node
// Prints the rules as hook context. Claude Code drops SubagentStart context
// unless it arrives as hookSpecificOutput JSON, so both events use that shape.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const event = process.argv[2] || 'SessionStart';
const skill = readFileSync(join(__dirname, '..', 'skills', 'tell-dont-ask', 'SKILL.md'), 'utf8');
const rules = skill.replace(/^---[\s\S]*?---\s*/, '');

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: event, additionalContext: rules },
}));
