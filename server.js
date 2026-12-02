const app = require('./src/app');
const { port } = require('./src/config/env');

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
