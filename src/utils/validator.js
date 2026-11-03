// SiKampus — Security, Validation & Anti-Injection Engine
// Protects against SQL Injection, Prototype Pollution, XSS, and Variable/Template Injection

// 1. Prototype Pollution Guard
const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function cleanObject(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(cleanObject);
  
  const clean = {};
  for (const [key, value] of Object.entries(obj)) {
    if (DANGEROUS_KEYS.has(key)) continue;
    clean[key] = (value && typeof value === 'object') ? cleanObject(value) : value;
  }
  return clean;
}

// 2. String Sanitizer & Control Character Stripper
export function sanitizeString(val, maxLength = 255) {
  if (val === null || val === undefined) return '';
  let str = String(val);
  
  // Strip null bytes and dangerous invisible ASCII control codes (except tab, newline)
  // \x00-\x08, \x0B, \x0C, \x0E-\x1F, \x7F
  str = str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  
  // Normalize Unicode
  try {
    str = str.normalize('NFKC');
  } catch {
    // fallback if normalization fails
  }
  
  // Trim and clamp to maximum safe length to prevent Storage Exhaustion DoS
  return str.trim().slice(0, maxLength);
}

// 3. Strict Alphanumeric Identifier Validator (Anti-SQLi for NIM, NIDN, NIP, Kode Matkul, IDs)
// Disallows SQL metacharacters: ' " ; -- /* \ = $ { } `
export function isSafeIdentifier(val, maxLength = 30) {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (trimmed.length === 0 || trimmed.length > maxLength) return false;
  // Allows letters, numbers, hyphens, underscores, dots, and forward slashes (e.g. 2024/2025)
  return /^[A-Za-z0-9_\-./]+$/.test(trimmed);
}

// 4. Email Validator (RFC 5322 Simplified)
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const clean = email.trim();
  if (clean.length > 100) return false;
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(clean);
}

// 5. Number Clamper & Validator (Anti-NaN & Anti-Type-Confusion)
export function clampNumber(val, min = 0, max = 100, defaultVal = 0) {
  const num = Number(val);
  if (isNaN(num) || !Number.isFinite(num)) return defaultVal;
  if (num < min) return min;
  if (num > max) return max;
  return num;
}

export function clampInteger(val, min = 0, max = 100, defaultVal = 0) {
  const num = parseInt(val, 10);
  if (isNaN(num) || !Number.isFinite(num)) return defaultVal;
  if (num < min) return min;
  if (num > max) return max;
  return num;
}

// 6. Time Format Validator (24-Hour HH:MM)
export function isValidTime(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return false;
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(timeStr.trim());
}

// 7. Injection Pattern Detector (SQLi, Template/Variable Injection, Script Injections)
export function detectInjectionPatterns(input) {
  if (!input || typeof input !== 'string') return { detected: false };
  
  const patterns = [
    { type: 'SQL Injection', regex: /(?:'|\b)(?:union\s+select|select\s+.*?\s+from|insert\s+into|delete\s+from|drop\s+table|update\s+.*?\s+set|or\s+['"\d\w]+\s*=\s*['"\d\w]+|--|;|\/\*)/i },
    { type: 'Template/Variable Injection', regex: /\$\{[^}]*\}|\{\{[^}]*\}\}|__proto__|process\.env|require\(|eval\(/i },
    { type: 'Cross-Site Scripting (XSS)', regex: /<script\b|<\/script>|javascript:|onerror\s*=|onload\s*=|onclick\s*=/i },
  ];
  
  for (const p of patterns) {
    if (p.regex.test(input)) {
      return { detected: true, type: p.type };
    }
  }
  return { detected: false };
}

// 8. General Schema Validator
export function validateRecord(schema, data) {
  const errors = [];
  const cleanData = {};
  
  for (const [field, rules] of Object.entries(schema)) {
    let val = data[field];
    
    // Required check
    if (rules.required && (val === undefined || val === null || val === '')) {
      errors.push(`${rules.label || field} wajib diisi.`);
      continue;
    }
    
    if (val === undefined || val === null || val === '') {
      cleanData[field] = rules.default !== undefined ? rules.default : (rules.type === 'number' ? null : '');
      continue;
    }
    
    // Type handling & validation
    if (rules.type === 'string') {
      const sanitized = sanitizeString(val, rules.maxLength || 255);
      
      if (rules.identifier && !isSafeIdentifier(sanitized, rules.maxLength || 30)) {
        errors.push(`${rules.label || field} hanya boleh memuat huruf, angka, tanda strip, atau titik.`);
      }
      
      if (rules.noInjection) {
        const inj = detectInjectionPatterns(sanitized);
        if (inj.detected) {
          errors.push(`${rules.label || field} mengandung karakter/pola tidak aman (${inj.type}).`);
        }
      }
      
      cleanData[field] = sanitized;
    } else if (rules.type === 'email') {
      const sanitized = sanitizeString(val, 100);
      if (sanitized && !isValidEmail(sanitized)) {
        errors.push(`Format email '${sanitized}' tidak valid.`);
      }
      cleanData[field] = sanitized;
    } else if (rules.type === 'number') {
      const min = rules.min !== undefined ? rules.min : -Infinity;
      const max = rules.max !== undefined ? rules.max : Infinity;
      const clamped = rules.integer ? clampInteger(val, min, max, rules.default || min) : clampNumber(val, min, max, rules.default || min);
      cleanData[field] = clamped;
    } else if (rules.type === 'enum') {
      if (rules.allowed && !rules.allowed.includes(val)) {
        errors.push(`${rules.label || field} harus salah satu dari: ${rules.allowed.join(', ')}.`);
        cleanData[field] = rules.default || rules.allowed[0];
      } else {
        cleanData[field] = val;
      }
    } else if (rules.type === 'time') {
      if (!isValidTime(val)) {
        errors.push(`Format jam '${val}' tidak valid (gunakan format HH:MM, contoh: 08:00).`);
      }
      cleanData[field] = sanitizeString(val, 5);
    } else {
      cleanData[field] = val;
    }
  }
  
  return {
    valid: errors.length === 0,
    errors,
    data: cleanObject(cleanData),
  };
}
