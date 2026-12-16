const express = require('express');
 
const app = express();
const port = process.env.PORT || 3000;
 
// v2 + v3: escape output to stop XSS (replaceAll ตามคำแนะนำของ SonarQube)
const escapeHtml = (s) => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;')
  .replaceAll('/', '&#x2F;');
 
// v1: ไม่ hard-code secret อ่านจาก App Service setting แทน
const secretKey = process.env.APP_SECRET;
 
// v1: ลบ eval() ออก input ของผู้ใช้จะไม่ถูกรันเป็นโค้ดอีก
app.get('/safe-api', (req, res) => {
  const safeOutput = escapeHtml(req.query.data);
  res.send(`Data received safely: ${safeOutput}`);
});
 
app.get('/', (req, res) => {
  res.send('Hello DevSecOps World!!');
});
 
if (require.main === module) {
  if (!secretKey) console.warn('APP_SECRET is not set');
  app.listen(port, () => console.log(`App listening on port ${port}`));
}



module.exports = app;
