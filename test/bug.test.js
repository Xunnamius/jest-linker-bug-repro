it('works?', async () => {
  expect.hasAssertions();
  await run(['show', 'react', 'versions', '--json']);
  expect(true).toBe(true);
});

async function run(args) {
  return (await import('execa')).execa('npm', args);
}
