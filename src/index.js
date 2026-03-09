const app = require('./app');
const { loadEnv } = require('./config/env');

const env = loadEnv();
const PORT = env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Interview Prep API running on port ${PORT}`);
});
