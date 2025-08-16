import crypto from 'crypto'
export function hmacSha256Hex(secret: string, payload: string){ return crypto.createHmac('sha256', secret).update(payload, 'utf8').digest('hex') }
export function buildAutoPostForm(action: string, fields: Record<string,string>){
  const inputs = Object.entries(fields).map(([k,v]) => `<input type="hidden" name="${k}" value="${v}"/>`).join('')
  return `<!doctype html><html><body onload="document.forms[0].submit()"><form method="post" action="${action}">${inputs}</form></body></html>`
}
