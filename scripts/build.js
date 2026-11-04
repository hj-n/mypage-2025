const { spawnSync } = require('child_process');

// CRA embeds this timestamp in the bundle, so it stays fixed until the next build.
const result = spawnSync(process.execPath, [require.resolve('react-scripts/scripts/build')], {
  stdio: 'inherit',
  env: { ...process.env, REACT_APP_BUILD_DATE: new Date().toISOString() },
});
if (result.error) throw result.error;
process.exit(result.status === null ? 1 : result.status);
