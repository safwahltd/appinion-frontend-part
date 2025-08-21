module.exports = {
  apps: [
    {
      name: "safwahmart-frontend",
      port: "3100",
      exec_mode: 'cluster',
      instances: 'max',
      script: "./.output/server/index.mjs",
      // watch: ".",
    },
  ],

  deploy: {
    dev: {
      user: "rafiq",
      host: "192.168.100.12",
      ref: "origin/master",
      repo: "git@github.com:appiniondev/safwahmart-frontend.git",
      path: "/var/www/html/safwahmart/frontend",
      "pre-deploy-local": "",
      "post-deploy":
        "npm install && npm run build && pm2 startOrRestart ecosystem.config.cjs",
      "pre-setup": "",
    },
  },
};
