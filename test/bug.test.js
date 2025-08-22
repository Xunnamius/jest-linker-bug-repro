it('works?', async () => {
  expect.hasAssertions();
  await run(['show', 'react', 'versions', '--json']);
  expect(true).toBeTrue();
});

async function run(args) {
  return (await import('execa')).execa('npm', args);
}
