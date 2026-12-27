import {
  getEnvSecretKeys,
  getAesSecret,
  encryptData,
  decryptData,
  safeEncrypt,
  safeDecrypt,
} from './cryptoUtils';

export { getEnvSecretKeys, getAesSecret, encryptData, decryptData, safeEncrypt, safeDecrypt };

export function encryptLinks(linksMap: Record<string, string>, secretKey?: string): string {
  return safeEncrypt(JSON.stringify(linksMap), secretKey);
}

export function decryptLinks(ciphertext: string, secretKey?: string): Record<string, string> {
  if (!ciphertext || typeof ciphertext !== 'string' || !ciphertext.trim()) return {};
  const dec = safeDecrypt(ciphertext.trim(), secretKey);
  if (!dec) return {};
  try {
    const parsed = JSON.parse(dec);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
  } catch {}
  return {};
}

export function generateSecureVaultFile(c: string, ts?: string): string {
  const defTs = "v2.NGAXbC07BX1F1CPi.Z_3TMguqLoX-Bw3kBF4PFS-BUld0LCUKGElt_ZE7l_pkogVcgc88Qttc17gLPoONICbF";
  return `export { getEnvSecretKeys, getAesSecret, encryptData, decryptData, safeEncrypt, safeDecrypt } from './cryptoUtils';\nexport const ENCRYPTED_LINKS = ${JSON.stringify(String(c || '').trim())};\nexport const ENCRYPTED_VAULT = ENCRYPTED_LINKS;\nexport const ENCRYPTED_TURNSTILE_SECRET = ${JSON.stringify(String(ts || defTs).trim())};\n`;
}

export const ENCRYPTED_LINKS = "v2.LTGW9p3Anrtg4XQ1.iDIfzSdUiu984snk3kcWN3jDu7PaNLsQslSAJYHuVFLw6vWrXMqV78NU8AUFZ4h49pCDDsbnbhuJZM9ZbnpkmG_FgLqqkkkcOU_jal_RiKXNK12HLp68XIAEuzS9vAq6zjewai70yT7SlOzClziEMRvII5S0-aUgsO6hgMIyRcYtZ-OlMcuCrff4D2dsUXzqDHZJMIE9wJss00VM";
export const ENCRYPTED_VAULT = ENCRYPTED_LINKS;
export const ENCRYPTED_TURNSTILE_SECRET = "v2.NGAXbC07BX1F1CPi.Z_3TMguqLoX-Bw3kBF4PFS-BUld0LCUKGElt_ZE7l_pkogVcgc88Qttc17gLPoONICbF";
