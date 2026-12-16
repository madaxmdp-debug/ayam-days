export default async function handler(req, res) {
  const year = Number(req.query.year);
  const month = Number(req.query.month);
  if (!Number.isInteger(year) || year < 2020 || year > 2100 || !Number.isInteger(month) || month < 1 || month > 12) {
    return res.status(400).json({ error: 'Paramètres year et month invalides.' });
  }
  const url = new URL(`https://api.aladhan.com/v1/calendar/${year}/${month}`);
  url.searchParams.set('latitude', '46.603354');
  url.searchParams.set('longitude', '1.888334');
  url.searchParams.set('method', '3');
  try {
    const upstream = await fetch(url.toString(), { headers: { accept: 'application/json' } });
    if (!upstream.ok) throw new Error(`AlAdhan HTTP ${upstream.status}`);
    const payload = await upstream.json();
    if (payload.code !== 200 || !Array.isArray(payload.data)) throw new Error('Réponse AlAdhan invalide');
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400');
    res.setHeader('X-AYAM-Source', 'AlAdhan / Muslim World League');
    return res.status(200).json({ data: payload.data, source: 'AlAdhan', method: 'Muslim World League', fetchedAt: new Date().toISOString(), status: 'forecast' });
  } catch (error) {
    return res.status(502).json({ error: 'Le service de calendrier est momentanément indisponible.' });
  }
}
