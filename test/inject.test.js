const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');

const script = join(__dirname, '..', 'hooks', 'inject.js');
const run = (event, input) => execFileSync(process.execPath, [script, event], { encoding: 'utf8', input: JSON.stringify(input) });

for (const [event, input] of [
  ['SessionStart', { hook_event_name: 'SessionStart', source: 'startup' }],
  ['SubagentStart', { hook_event_name: 'SubagentStart', agent_type: 'general-purpose' }],
]) {
  test(`${event} gets the rules without frontmatter`, () => {
    const output = JSON.parse(run(event, input));
    assert.equal(output.hookSpecificOutput.hookEventName, event);
    assert.match(output.hookSpecificOutput.additionalContext, /^# Tell, Don't Ask\n/);
  });
}

test('a fork gets nothing, because it inherits the rules from its session', () => {
  assert.equal(run('SubagentStart', { hook_event_name: 'SubagentStart', agent_type: 'fork' }), '');
});
