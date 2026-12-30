'use strict';
if (typeof module !== 'undefined')
  module.exports = {
    test_page: 'tests/index.html?hidepassed&dockcontainer',
    reporter: process.env.CI ? 'dot' : 'tap',
    disable_watching: true,
    launch_in_ci: ['Chrome', 'Firefox'],
    launch_in_dev: ['Chrome', 'Firefox'],
    // Run both browsers at the same time in CI mode (testem's default of 1 runs them one after the other).
    parallel: 2,
    browser_start_timeout: 120,
    browser_args: {
      Chrome: {
        dev: ['--auto-open-devtools-for-tabs'],
        ci: [
          // --no-sandbox is needed when running Chrome inside a container
          process.env.CI ? '--no-sandbox' : null,
          '--headless',
          '--disable-dev-shm-usage',
          '--disable-software-rasterizer',
          '--mute-audio',
          '--remote-debugging-port=0',
          '--window-size=1440,900'
        ].filter(Boolean)
      },
      Firefox: {
        dev: ['-devtools'],
        ci: ['-headless', '--width=1440', '--height=900']
      }
    }
  };
