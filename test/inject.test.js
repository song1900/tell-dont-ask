const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');

const script = join(__dirname, '..', 'hooks', 'inject.js');

for (const event of ['SessionStart', 'SubagentStart']) {
  test(`${event} gets the rules without frontmatter`, () => {
    const output = JSON.parse(execFileSync(process.execPath, [script, event], { encoding: 'utf8' }));
    assert.equal(output.hookSpecificOutput.hookEventName, event);
    assert.match(output.hookSpecificOutput.additionalContext, /^# Tell, Don't Ask\n/);
  });
}
