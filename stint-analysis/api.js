const api = 'https://drrvqatxcnvwqomcufgn.supabase.co/rest/v1/rpc/';
const publishableKey = 'sb_publishable_S4fgWUdHyHROfj_XrJaw9A_3JwXFTOn';
async function stintRpc(name, args = {}) {
  const response = await fetch(api + 'dacc_s3_' + name, {
    method: 'POST', cache: 'no-store', credentials: 'omit',
    headers: { 'Content-Type': 'application/json', apikey: publishableKey },
    body: JSON.stringify(args)
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Could not reach the dashboard. Please try again.');
  }
  return response.json();
}
function fragmentKey(label, pattern) {
  const fragment = new URLSearchParams(location.hash.slice(1));
  const provided = fragment.get(label);
  const slot = 'dacc-stint-' + label;
  if (provided !== null) {
    history.replaceState(null, '', location.pathname + location.search);
    try { sessionStorage.removeItem(slot); } catch {}
    if (!pattern.test(provided)) return '';
    try { sessionStorage.setItem(slot, provided); } catch {}
    return provided;
  }
  try { return sessionStorage.getItem(slot) || ''; } catch { return ''; }
}
async function photoAsBase64(file) {
  if (!file) return null;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Could not read that image.'));
    reader.readAsDataURL(file);
  });
}
