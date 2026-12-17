const express = require('express');
 
const app = express();
app.disable('x-powered-by');   // ไม่บอกเวอร์ชันของ framework (Sonar S5689)
 
// v2 + v3: escape output to stop XSS
const escapeHtml = (s) => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;')
  .replaceAll('/', '&#x2F;');
 
// v1: eval() removed, so user input is never executed as code
app.get('/safe-api', (req, res) => {
  const safeOutput = escapeHtml(req.query.data);
  res.send(`Data received safely: ${safeOutput}`);
});
 
app.get('/', (req, res) => {
  res.send('Hello DevSecOps World!!');
});
 
// v1: no hard-coded secret; read it from the environment when the server starts
function start(port) {
  if (!process.env.APP_SECRET) console.warn('APP_SECRET is not set');
  return app.listen(port, () => console.log(`App listening on port ${port}`));
}
 
if (require.main === module) start(process.env.PORT || 3000);
 
module.exports = app;
module.exports.start = start;
