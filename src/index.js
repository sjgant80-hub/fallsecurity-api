// fallsecurity-api · Express HTTP wrapper around fallsecurity-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'fallsecurity', version: '1.0.0' }));

app.post('/sha256', async (req, res) => {
  try {
    const { sha256 } = await import('@ai-native-solutions/fallsecurity-sdk');
    const out = typeof sha256 === 'function' ? await sha256(req.body) : { error: 'sha256 not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/escapeHtml', async (req, res) => {
  try {
    const { escapeHtml } = await import('@ai-native-solutions/fallsecurity-sdk');
    const out = typeof escapeHtml === 'function' ? await escapeHtml(req.body) : { error: 'escapeHtml not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/addMsg', async (req, res) => {
  try {
    const { addMsg } = await import('@ai-native-solutions/fallsecurity-sdk');
    const out = typeof addMsg === 'function' ? await addMsg(req.body) : { error: 'addMsg not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/updateTelemetry', async (req, res) => {
  try {
    const { updateTelemetry } = await import('@ai-native-solutions/fallsecurity-sdk');
    const out = typeof updateTelemetry === 'function' ? await updateTelemetry(req.body) : { error: 'updateTelemetry not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/sendChat', async (req, res) => {
  try {
    const { sendChat } = await import('@ai-native-solutions/fallsecurity-sdk');
    const out = typeof sendChat === 'function' ? await sendChat(req.body) : { error: 'sendChat not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/reinitCube', async (req, res) => {
  try {
    const { reinitCube } = await import('@ai-native-solutions/fallsecurity-sdk');
    const out = typeof reinitCube === 'function' ? await reinitCube(req.body) : { error: 'reinitCube not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('fallsecurity-api listening on :' + PORT));
