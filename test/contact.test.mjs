import assert from 'node:assert/strict';
import test from 'node:test';
import nodemailer from 'nodemailer';
import handler from '../api/contact.ts';

test('Nebunny mail has a stable subject, preserves the topic and leaves briefs unchanged', async (t) => {
  // Use Nodemailer's in-memory transport. Nothing leaves the test process.
  const transport = nodemailer.createTransport({ jsonTransport: true });
  const messages = [];
  t.mock.method(nodemailer, 'createTransport', () => ({
    async sendMail(mail) {
      const { message } = await transport.sendMail(mail);
      messages.push(JSON.parse(message));
    },
  }));
  process.env.EMAIL_USER = 'inbox@example.org';
  process.env.EMAIL_PASS = 'test-only';
  process.env.VERCEL_ENV = 'development';
  process.env.NODE_ENV = 'test';
  const responseHeaders = new Map();
  const post = (body, headers = {}) =>
    handler(
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: 'https://daniel-vagner.dev',
          host: 'daniel-vagner.dev',
          ...headers,
        },
        body,
      },
      {
        status: (code) => ({ json: () => code }),
        setHeader: (name, value) => responseHeaders.set(name, value),
      },
    );
  const support = {
    source: 'nebunny-support',
    email: 'player@example.org',
    message: 'A <question> about the game',
  };
  for (const topic of ['Nákup a odemčení hry', 'Technical issue']) {
    assert.equal(await post({ ...support, topic }), 200);
    const mail = messages.at(-1);
    assert.equal(mail.subject, 'Nebunny support');
    assert.equal(mail.to[0].address, 'inbox@example.org');
    assert.equal(mail.replyTo[0].address, support.email);
    assert.ok(mail.text.includes(topic));
    assert.ok(mail.html.includes(topic));
    assert.ok(mail.html.includes('&lt;question&gt;'));
  }
  assert.equal(await post(support), 400);
  assert.equal(await post({ ...support, topic: 'Other', hp_field: 'bot' }), 200);
  assert.equal(messages.length, 2);
  assert.equal(
    await post({ name: 'Alex', email: 'alex@example.org', description: 'Project' }),
    200,
  );
  assert.equal(messages.at(-1).subject, 'Poptávka: projekt – Alex');
  const valid = { ...support, topic: 'Other' };
  assert.equal(await post(valid), 429);
  assert.equal(responseHeaders.get('Retry-After'), '600');
  assert.equal(await post(valid, { origin: 'https://another-site.vercel.app' }), 403);
  assert.equal(
    await post(
      { ...valid, email: 'a@example.org,b@example.org' },
      {
        'x-forwarded-for': '192.0.2.1',
      },
    ),
    400,
  );
  assert.equal(messages.length, 3);
});
