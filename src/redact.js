const SECRET_PATTERNS=[
{name:"Email addresses",regex:/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi},
{name:"IPv4 addresses",regex:/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g},
{name:"Bearer tokens",regex:/\bBearer\s+[A-Za-z0-9._~+/=-]{8,}/gi},
{name:"Credential assignments",regex:/((?:\bpassword|passwd|passphrase|pwd|token|access[_-]?token|refresh[_-]?token|api[_-]?key|secret|client[_-]?secret|authorization|auth[_-]?key|credential|private[_-]?key)\s*(?:[:=]\s*>?|=>)\s*)(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\s,;]+)/gi},
{name:"IPv6 addresses",regex:/(?<![\w:])(?=[0-9a-f:]*:[0-9a-f:]*:)[0-9a-f]{0,4}(?::[0-9a-f]{0,4}){2,7}(?![\w:])/gi},
{name:"Username fields",regex:/((?:\busername|user_name|user|account|login)\s*(?:[:=]\s*>?|=>)\s*)(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\s,;]+)/gi},
{name:"Hostname fields",regex:/((?:\bhostname|host_name|host|computer_name|computer)\s*(?:[:=]\s*>?|=>)\s*)(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\s,;]+)/gi},
{name:"Private key blocks",regex:/-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g},
{name:"JWT-like tokens",regex:/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g},
{name:"Long hex identifiers",regex:/\b[0-9a-f]{32,}\b/gi},
{name:"High-entropy token-like strings",regex:/\b(?=[A-Za-z0-9_+\/=-]{24,}\b)(?=[A-Za-z0-9_+\/=-]*[A-Z])(?=[A-Za-z0-9_+\/=-]*[a-z])(?=[A-Za-z0-9_+\/=-]*[0-9])[A-Za-z0-9_+\/=-]{24,}\b/g}
];
function redactMatch(name,match){if(name==="Credential assignments"){const split=match.search(/[:=]/);return match.slice(0,split+1)+" [REDACTED]";}if(name==="Bearer tokens")return "Bearer [REDACTED]";return "[REDACTED]";}
export function redactText(text,options={}){let result=String(text);const enabled=options.enabled||SECRET_PATTERNS.map(item=>item.name);let replacements=0;for(const item of SECRET_PATTERNS){if(!enabled.includes(item.name))continue;result=result.replace(item.regex,(...args)=>{replacements++;if(["Credential assignments","Username fields","Hostname fields"].includes(item.name))return args[1]+"[REDACTED]";return redactMatch(item.name,args[0]);});}return{text:result,replacements};}
export function getRedactionRules(){return SECRET_PATTERNS.map(item=>item.name);}
