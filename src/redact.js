const SECRET_PATTERNS=[
{name:"Email addresses",regex:/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi},
{name:"IPv4 addresses",regex:/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g},
{name:"Bearer tokens",regex:/\bBearer\s+[A-Za-z0-9._~+/=-]{8,}/gi},
{name:"Credential assignments",regex:/\b(password|passwd|passphrase|pwd|token|access[_-]?token|refresh[_-]?token|api[_-]?key|secret|client[_-]?secret|authorization|auth[_-]?key|credential|private[_-]?key)\s*(?:[:=]\s*>?|=>)\s*(?:[\"'][^\"']{1,500}[\"']|[^\s,;]+(?:\s+[^,;]{1,120})?)/gi},
{name:"Private key blocks",regex:/-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g},
{name:"JWT-like tokens",regex:/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g},
{name:"Long hex identifiers",regex:/\b[0-9a-f]{32,}\b/gi},
{name:"High-entropy token-like strings",regex:/\b(?=[A-Za-z0-9_+\/=-]{24,}\b)(?=[A-Za-z0-9_+\/=-]*[A-Z])(?=[A-Za-z0-9_+\/=-]*[a-z])(?=[A-Za-z0-9_+\/=-]*[0-9])[A-Za-z0-9_+\/=-]{24,}\b/g}
];
function redactMatch(name,match){if(name==="Credential assignments"){const split=match.search(/[:=]/);return match.slice(0,split+1)+" [REDACTED]";}if(name==="Bearer tokens")return "Bearer [REDACTED]";return "[REDACTED]";}
export function redactText(text,options={}){let result=String(text);const enabled=options.enabled||SECRET_PATTERNS.map(item=>item.name);let replacements=0;for(const item of SECRET_PATTERNS){if(!enabled.includes(item.name))continue;result=result.replace(item.regex,match=>{replacements++;return redactMatch(item.name,match);});}return{text:result,replacements};}
export function getRedactionRules(){return SECRET_PATTERNS.map(item=>item.name);}
