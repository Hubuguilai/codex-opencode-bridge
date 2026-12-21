import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const endpoint = 'https://opencode.ai/inference/v1/models';
const snapshot = new URL('../docs/receipts/free-models-catalog-20261221.json', import.meta.url);

// A catalog entry is a candidate only. This module never changes installer profiles.
export function zeroPriceChatModels(catalog) {
  if (!Array.isArray(catalog?.data)) throw new Error('Missing catalog data.');
  const models = [];
  const ids = new Set();
  let priced = 0;
  for (const entry of catalog.data) {
    if (entry?.type !== 'chat') continue;
    const {id, name, recommended_api: api, capabilities} = entry;
    if (typeof id !== 'string' || !id.trim() || ids.has(id)) throw new Error('Missing or duplicate chat ID.');
    ids.add(id);
    const {input, output} = entry.cost?.text ?? {};
    if (!Number.isFinite(input?.price) || !Number.isFinite(output?.price)) continue;
    priced++;
    if (input.price !== 0 || output.price !== 0) continue;
    const tools = capabilities?.tools?.supported;
    models.push({id, name: typeof name === 'string' ? name : null,
      api: typeof api === 'string' ? api : null, tools: typeof tools === 'boolean' ? tools : null});
  }
  if (!priced) throw new Error('No chat pricing in catalog.');
  return models.sort((a,b) => a.id.localeCompare(b.id));
}

export function compareCatalog(previous, current) {
  const before = new Map(previous.map(m => [m.id, m]));
  const after = new Map(current.map(m => [m.id, m]));
  const changed = [];
  for (const [id, model] of after) {
    if (!before.has(id)) continue;
    const fields = ['name', 'api', 'tools'].filter(key => before.get(id)[key] !== model[key]);
    if (fields.length) changed.push({id, fields});
  }
  return {
    added: current.filter(m => !before.has(m.id)).map(m => m.id),
    noLongerZeroPriceChat: previous.filter(m => !after.has(m.id)).map(m => m.id),
    changed,
  };
}

export async function checkCatalog(request = fetch) {
  const baseline = JSON.parse(readFileSync(snapshot, 'utf8'));
  const response = await request(endpoint, {redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(15000)});
  if (!response.ok) throw new Error('Catalog request failed.');
  const models = zeroPriceChatModels(await response.json());
  const diff = compareCatalog(baseline.models, models);
  return {baseline: baseline.checkedAt, zeroPriceChatCount: models.length, ...diff,
    reviewRequired: Object.values(diff).some(rows => rows.length > 0)};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = await checkCatalog();
    console.log(JSON.stringify(result, null, 2));
    if (result.reviewRequired) process.exitCode = 1;
  } catch {
    console.error('Cannot verify the public OpenCode catalog. Check connectivity and the response format.');
    process.exitCode = 2;
  }
}
