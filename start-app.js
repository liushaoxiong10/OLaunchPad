const { spawn } = require('child_process');
const path = require('path');

// Start the Electron app directly
const electronPath = require('electron');
const appPath = path.join(__dirname, 'src/main.js');

const child = spawn(electronPath, [appPath], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
    ELECTRON_IS_DEV: 'false'
  }
});

child.on('close', (code) => {
  process.exit(code);
});