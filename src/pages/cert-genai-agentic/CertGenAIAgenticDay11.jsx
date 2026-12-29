import React, { useState } from 'react';
import {
  CheckCircle, Cpu, Layers, Code, Globe, Key, Server, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target,
  RotateCcw, Send, Play, Eye, EyeOff, Compass, Shield, Database
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY11_SECTIONS,
  DAY11_METADATA,
  DAY11_OBJECTIVES,
  API_INTRO_DATA,
  HTTP_METHODS_TABLE,
  HTTP_STATUS_CODES,
  JSON_INTRO_DATA,
  PYTHON_JSON_MODULE,
  REQUESTS_EXAMPLES,
  ERROR_HANDLING_DATA,
  ENV_VARS_DATA,
  AI_API_SIMULATION_DATA,
  WEATHER_API_PROJECT
} from './day11Data';
import {
  DAY11_SANDBOX_EXERCISES,
  DAY11_EXERCISES,
  DAY11_MCQS,
  DAY11_SHORT_ANSWERS,
  DAY11_CODING_QUESTIONS,
  DAY11_ASSIGNMENT,
  DAY11_SUMMARY
} from './day11PracticeData';

const BOX_STYLE = {
  background: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '14px',
  padding: '1.5rem',
  marginBottom: '1.5rem'
};

const HIGHLIGHT_DEF_STYLE = {
  background: '#eff6ff',
  borderLeft: '4px solid #2563eb',
  borderRadius: '10px',
  padding: '1rem 1.25rem',
  marginBottom: '1rem',
  color: '#1e3a8a',
  fontSize: '0.95rem',
  lineHeight: 1.6
};

const IMPORTANT_NOTE_STYLE = {
  background: '#fffbeb',
  border: '1px solid #fde68a',
  borderLeft: '4px solid #d97706',
  borderRadius: '10px',
  padding: '0.95rem 1.2rem',
  color: '#78350f',
  fontSize: '0.9rem',
  lineHeight: 1.55
};

function SectionHeading({ icon: Icon, title, subtitle, color = '#2563eb' }) {
  return (
    <div style={{ marginBottom: '1.15rem' }}>
      <h2 style={{ margin: '0 0 0.35rem 0', fontSize: '1.32rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px' }}>
        {Icon && <Icon size={22} color={color} />}
        <span>{title}</span>
      </h2>
      {subtitle && <p style={{ margin: 0, color: '#475569', fontSize: '0.94rem', lineHeight: 1.55 }}>{subtitle}</p>}
    </div>
  );
}

function OutputTerminal({ output, label = 'Expected Output' }) {
  return (
    <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '10px', overflow: 'hidden', marginTop: '0.6rem' }}>
      <div style={{ background: '#1e293b', color: '#94a3b8', fontSize: '0.74rem', fontWeight: 700, padding: '0.35rem 0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </div>
      <pre style={{ margin: 0, padding: '0.75rem 0.95rem', color: '#34d399', fontFamily: 'monospace', fontSize: '0.84rem', lineHeight: 1.55, whiteSpace: 'pre-wrap', overflowX: 'auto' }}>
        {output}
      </pre>
    </div>
  );
}

function ApiFlowDiagram({ steps, title = 'API Communication Flow' }) {
  return (
    <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1d4ed8', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
        {steps.map((st, idx) => (
          <React.Fragment key={`${st}-${idx}`}>
            <div style={{
              flex: '1 1 135px',
              background: idx === 0 || idx === steps.length - 1 ? '#eff6ff' : '#ffffff',
              border: `1.5px solid ${idx === 0 || idx === steps.length - 1 ? '#2563eb' : '#cbd5e1'}`,
              borderRadius: '10px',
              padding: '0.55rem 0.7rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#0f172a',
              textAlign: 'center'
            }}>
              {st}
            </div>
            {idx < steps.length - 1 && <ArrowRight size={14} color="#64748b" style={{ flexShrink: 0 }} />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

class PyDict {
  constructor(entries = []) {
    this.map = {};
    entries.forEach(([k, v]) => { this.map[String(k)] = v; });
  }
}
class PyResponse {
  constructor(status, payload) {
    this.isResponse = true;
    this.status_code = status;
    this._payload = payload;
    this.text = JSON.stringify(toPlainJson(payload));
  }
}

function fromPlainJson(val) {
  if (Array.isArray(val)) return val.map(fromPlainJson);
  if (val && typeof val === 'object') {
    return new PyDict(Object.entries(val).map(([k, v]) => [k, fromPlainJson(v)]));
  }
  return val;
}

function toPlainJson(val) {
  if (val instanceof PyDict) {
    const obj = {};
    for (const [k, v] of Object.entries(val.map)) obj[k] = toPlainJson(v);
    return obj;
  }
  if (Array.isArray(val)) return val.map(toPlainJson);
  return val;
}

function splitTopLevelArgs(str, sep = ',') {
  const parts = [];
  let curr = '';
  let depth = 0;
  let quote = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      curr += ch;
      if (ch === quote && str[i - 1] !== '\\') quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      curr += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      curr += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth--;
      curr += ch;
    } else if (ch === sep && depth === 0) {
      parts.push(curr.trim());
      curr = '';
    } else {
      curr += ch;
    }
  }
  if (curr.trim()) parts.push(curr.trim());
  return parts;
}

function findTopLevelToken(expr, tokens, rightToLeft = false) {
  const indices = [];
  let depth = 0;
  let quote = null;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) { if (ch === quote && expr[i - 1] !== '\\') quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (depth === 0) indices.push(i);
  }
  const ordered = rightToLeft ? [...indices].reverse() : indices;
  for (const idx of ordered) {
    for (const tok of tokens) {
      if (expr.slice(idx, idx + tok.length) === tok) {
        if (/^[a-z\s]+$/.test(tok)) {
          const before = idx === 0 ? ' ' : expr[idx - 1];
          const after = expr[idx + tok.length] || ' ';
          if (!/[\s(\])]/.test(before) || !/[\s(["'-]/.test(after)) continue;
        }
        if (tok === '/' && (expr[idx + 1] === '/' || expr[idx - 1] === '/')) continue;
        if ((tok === '<' || tok === '>') && expr[idx + 1] === '=') continue;
        if ((tok === '+' || tok === '-') && idx === 0) continue;
        if ((tok === '+' || tok === '-') && /[+\-*/%<=([,]/.test(expr.slice(0, idx).trim().slice(-1))) continue;
        return { op: tok, idx };
      }
    }
  }
  return null;
}

function isWrappedEntirely(expr, openCh, closeCh) {
  if (!expr.startsWith(openCh) || !expr.endsWith(closeCh)) return false;
  let depth = 0;
  let quote = null;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) { if (ch === quote && expr[i - 1] !== '\\') quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0 && i < expr.length - 1) return false;
    }
  }
  return depth === 0;
}

function findLastTopDot(prefix) {
  let depth = 0;
  let quote = null;
  let lastDot = -1;
  for (let i = 0; i < prefix.length; i++) {
    const ch = prefix[i];
    if (quote) { if (ch === quote && prefix[i - 1] !== '\\') quote = null; }
    else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (ch === '.' && depth === 0) lastDot = i;
  }
  return lastDot;
}

function findTopParenCall(expr) {
  if (!expr.endsWith(')')) return null;
  let depth = 0;
  let quote = null;
  for (let i = expr.length - 1; i >= 0; i--) {
    const ch = expr[i];
    if (quote) { if (ch === quote && expr[i - 1] !== '\\') quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === ')') depth++;
    else if (ch === '(') {
      depth--;
      if (depth === 0) return { target: expr.slice(0, i).trim(), argsStr: expr.slice(i + 1, -1) };
    }
  }
  return null;
}

function findTopBracketSubscript(expr) {
  if (!expr.endsWith(']')) return null;
  let depth = 0;
  let quote = null;
  for (let i = expr.length - 1; i >= 0; i--) {
    const ch = expr[i];
    if (quote) { if (ch === quote && expr[i - 1] !== '\\') quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === ']') depth++;
    else if (ch === '[') {
      depth--;
      if (depth === 0) return { target: expr.slice(0, i).trim(), sliceStr: expr.slice(i + 1, -1) };
    }
  }
  return null;
}

function formatPyValue(val, repr = false) {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (val instanceof PyDict) {
    const pairs = Object.entries(val.map).map(([k, v]) => `'${k}': ${formatPyValue(v, true)}`);
    return `{${pairs.join(', ')}}`;
  }
  if (Array.isArray(val)) return `[${val.map(v => formatPyValue(v, true)).join(', ')}]`;
  if (typeof val === 'number') return Object.is(val, -0) ? '0' : String(val);
  return repr ? `'${String(val)}'` : String(val);
}

// Browser Python Day 11 Sandbox: supports json (loads/dumps), os.getenv + load_dotenv(),
// mock requests.get/post + Response(.status_code, .text, .json()), try/except, dicts, lists & f-strings.
function runDay11PythonSimulator(source, simInputsRaw) {
  const inputsQueue = simInputsRaw ? simInputsRaw.split(',').map(s => s.trim()) : [];
  let inputIdx = 0;
  const mockDotEnv = { AI_API_KEY: 'af_key_demo_9912', APP_ENV: 'development' };
  let envLoaded = false;
  const vars = {};
  const outLines = [];

  const stripComment = (line) => {
    let q = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) { if (ch === q && line[i - 1] !== '\\') q = null; }
      else if (ch === '"' || ch === "'") q = ch;
      else if (ch === '#') return line.slice(0, i);
    }
    return line;
  };

  const mergeMultiline = (src) => {
    const raw = src.split('\n');
    const merged = [];
    let buf = '';
    let bufLine = 1;
    let bufIndent = 0;
    let depth = 0;
    for (let i = 0; i < raw.length; i++) {
      const clean = stripComment(raw[i]);
      const trimmed = clean.trim();
      if (!trimmed && depth === 0) continue;
      if (depth === 0) {
        buf = trimmed;
        bufLine = i + 1;
        bufIndent = clean.search(/\S/);
      } else {
        buf += ' ' + trimmed;
      }
      let q = null;
      for (const c of trimmed) {
        if (q) { if (c === q) q = null; }
        else if (c === '"' || c === "'") q = c;
        else if (c === '(' || c === '[' || c === '{') depth++;
        else if (c === ')' || c === ']' || c === '}') depth--;
      }
      if (depth <= 0) {
        depth = 0;
        merged.push({ lineNo: bufLine, indent: bufIndent, text: buf });
      }
    }
    return merged;
  };

  const splitNamedArgs = (argsStr, lineNo) => {
    const pos = [];
    const kw = {};
    if (!argsStr.trim()) return { pos, kw };
    for (const rawArg of splitTopLevelArgs(argsStr)) {
      let eq = -1;
      let q = null;
      let d = 0;
      for (let i = 0; i < rawArg.length; i++) {
        const ch = rawArg[i];
        if (q) { if (ch === q && rawArg[i - 1] !== '\\') q = null; }
        else if (ch === '"' || ch === "'") q = ch;
        else if (ch === '(' || ch === '[' || ch === '{') d++;
        else if (ch === ')' || ch === ']' || ch === '}') d--;
        else if (ch === '=' && d === 0 && rawArg[i + 1] !== '=' && !'!<>=+-*/%'.includes(rawArg[i - 1])) { eq = i; break; }
      }
      if (eq > 0) kw[rawArg.slice(0, eq).trim()] = evalExpr(rawArg.slice(eq + 1), lineNo);
      else pos.push(evalExpr(rawArg, lineNo));
    }
    return { pos, kw };
  };

  const mockHttpGet = (url, params) => {
    const u = String(url).toLowerCase();
    if (u.includes('weather') || u.includes('open-meteo')) {
      const cityRaw = String(params?.map?.city || params?.map?.name || 'Madurai').trim();
      const cityKey = cityRaw.toLowerCase();
      const weatherDb = {
        madurai: { city: 'Madurai', temp: 33.2, humidity: 52 },
        theni: { city: 'Theni', temp: 31.4, humidity: 56 },
        chennai: { city: 'Chennai', temp: 34.8, humidity: 68 }
      };
      if (cityKey in weatherDb) return new PyResponse(200, fromPlainJson(weatherDb[cityKey]));
      return new PyResponse(404, fromPlainJson({ error: `City '${cityRaw}' not found` }));
    }
    if (u.includes('todos/1')) {
      return new PyResponse(200, fromPlainJson({ id: 1, title: 'delectus aut autem', completed: false }));
    }
    return new PyResponse(200, fromPlainJson({ status: 'ok', url }));
  };

  const mockHttpPost = (url, jsonBody) => {
    if (String(url).includes('mock-llm')) {
      return new PyResponse(200, fromPlainJson({
        reply: '[Mock AI] APIs let apps exchange structured JSON cleanly!',
        tokens: 24
      }));
    }
    return new PyResponse(201, fromPlainJson({ created: true, data: toPlainJson(jsonBody) }));
  };

  const evalExpr = (rawExpr, lineNo) => {
    const expr = rawExpr.trim();
    if (!expr) throw new Error(`SyntaxError on line ${lineNo}: invalid syntax`);

    const cmpHit = findTopLevelToken(expr, ['not in', '==', '!=', '>=', '<=', '>', '<', 'in'], false);
    if (cmpHit) {
      const l = evalExpr(expr.slice(0, cmpHit.idx), lineNo);
      const r = evalExpr(expr.slice(cmpHit.idx + cmpHit.op.length), lineNo);
      if (cmpHit.op === '==') return l === r;
      if (cmpHit.op === '!=') return l !== r;
      if (cmpHit.op === '>') return l > r;
      if (cmpHit.op === '<') return l < r;
      if (cmpHit.op === '>=') return l >= r;
      if (cmpHit.op === '<=') return l <= r;
      if (cmpHit.op === 'in') return typeof r === 'string' ? r.includes(String(l)) : Array.isArray(r) ? r.includes(l) : false;
      return true;
    }

    const addHit = findTopLevelToken(expr, ['+', '-'], true);
    if (addHit) {
      const l = evalExpr(expr.slice(0, addHit.idx), lineNo);
      const r = evalExpr(expr.slice(addHit.idx + 1), lineNo);
      return addHit.op === '+' ? l + r : l - r;
    }

    if (isWrappedEntirely(expr, '[', ']')) {
      const inner = expr.slice(1, -1).trim();
      return inner ? splitTopLevelArgs(inner).map(it => evalExpr(it, lineNo)) : [];
    }
    if (isWrappedEntirely(expr, '{', '}')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return new PyDict([]);
      const entries = splitTopLevelArgs(inner).map(pair => {
        const colon = pair.indexOf(':');
        return [evalExpr(pair.slice(0, colon), lineNo), evalExpr(pair.slice(colon + 1), lineNo)];
      });
      return new PyDict(entries);
    }

    if ((expr.startsWith('"') && expr.endsWith('"') && expr.length >= 2) || (expr.startsWith("'") && expr.endsWith("'") && expr.length >= 2)) {
      return expr.slice(1, -1);
    }
    if (((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) && expr.length >= 3) {
      return expr.slice(2, -1).replace(/\{([^}]+)\}/g, (_, sub) => formatPyValue(evalExpr(sub, lineNo)));
    }

    if (expr === 'True') return true;
    if (expr === 'False') return false;
    if (expr === 'None') return null;
    if (/^-?\d+$/.test(expr)) return parseInt(expr, 10);
    if (/^-?\d+\.\d+$/.test(expr)) return parseFloat(expr);

    // Subscript / Slice: target[idx] or target[:4]
    const subHit = findTopBracketSubscript(expr);
    if (subHit) {
      const container = evalExpr(subHit.target, lineNo);
      const sText = subHit.sliceStr.trim();
      if (sText.includes(':')) {
        const [a, b] = sText.split(':').map(x => x.trim() ? evalExpr(x, lineNo) : undefined);
        return container.slice(a ?? 0, b);
      }
      const key = evalExpr(sText, lineNo);
      return container instanceof PyDict ? container.map[String(key)] : container[key];
    }

    // Call expression
    const callHit = findTopParenCall(expr);
    if (callHit) {
      const { target, argsStr } = callHit;
      const dotIdx = findLastTopDot(target);
      if (dotIdx > 0) {
        const modOrObj = target.slice(0, dotIdx).trim();
        const method = target.slice(dotIdx + 1).trim();
        const { pos, kw } = splitNamedArgs(argsStr, lineNo);

        if (modOrObj === 'json' && method === 'loads') {
          try { return fromPlainJson(JSON.parse(String(pos[0]))); }
          catch { throw new Error(`JSONDecodeError on line ${lineNo}: Expecting valid JSON string`); }
        }
        if (modOrObj === 'json' && method === 'dumps') {
          return JSON.stringify(toPlainJson(pos[0]), null, kw.indent ?? 0);
        }
        if (modOrObj === 'os' && method === 'getenv') {
          const k = String(pos[0]);
          const fallback = pos.length > 1 ? pos[1] : null;
          if (envLoaded && k in mockDotEnv) return mockDotEnv[k];
          return k in mockDotEnv ? mockDotEnv[k] : fallback;
        }
        if (modOrObj === 'requests' && method === 'get') return mockHttpGet(pos[0], kw.params);
        if (modOrObj === 'requests' && method === 'post') return mockHttpPost(pos[0], kw.json);

        const objVal = evalExpr(modOrObj, lineNo);
        if (objVal instanceof PyResponse && method === 'json') return objVal._payload;
        if (objVal instanceof PyDict && method === 'get') {
          const k = String(pos[0]);
          return k in objVal.map ? objVal.map[k] : (pos[1] ?? null);
        }
      }

      const { pos } = splitNamedArgs(argsStr, lineNo);
      if (target === 'print') { outLines.push(pos.map(v => formatPyValue(v)).join(' ')); return null; }
      if (target === 'input') {
        const prompt = pos[0] ? String(pos[0]) : '';
        const provided = inputsQueue[inputIdx] !== undefined ? inputsQueue[inputIdx] : 'Madurai';
        inputIdx++;
        if (prompt) outLines.push(`${prompt}${provided}`);
        return String(provided);
      }
      if (target === 'load_dotenv') { envLoaded = true; return true; }
      if (target === 'len') return pos[0]?.length ?? 0;
      if (target === 'str') return formatPyValue(pos[0]);
      if (target === 'int') return parseInt(String(pos[0]), 10);
    }

    const dotIdx = findLastTopDot(expr);
    if (dotIdx > 0) {
      const base = evalExpr(expr.slice(0, dotIdx), lineNo);
      const attr = expr.slice(dotIdx + 1).trim();
      if (base instanceof PyResponse) return base[attr];
    }

    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) {
      if (!(expr in vars)) throw new Error(`NameError on line ${lineNo}: name '${expr}' is not defined`);
      return vars[expr];
    }

    throw new Error(`SyntaxError on line ${lineNo}: could not parse '${expr}'`);
  };

  const parsedLines = mergeMultiline(source);

  const execBlock = (startIdx, expectedIndent) => {
    let idx = startIdx;
    while (idx < parsedLines.length) {
      const curr = parsedLines[idx];
      if (curr.indent < expectedIndent) return idx;
      if (curr.indent > expectedIndent) throw new Error(`IndentationError on line ${curr.lineNo}: unexpected indent`);
      const stmt = curr.text;

      if (stmt.startsWith('import ') || stmt.startsWith('from ') || stmt === 'pass') { idx++; continue; }

      if (stmt === 'try:') {
        const tStart = idx + 1;
        const tIndent = parsedLines[tStart].indent;
        let scan = tStart;
        while (scan < parsedLines.length && parsedLines[scan].indent >= tIndent) scan++;
        let exceptIdx = scan;
        let exceptVar = null;
        let exStart = -1;
        let exIndent = tIndent;
        let exEnd = scan;
        if (exceptIdx < parsedLines.length && parsedLines[exceptIdx].text.startsWith('except')) {
          const asMatch = parsedLines[exceptIdx].text.match(/as\s+([A-Za-z_][A-Za-z0-9_]*):$/);
          if (asMatch) exceptVar = asMatch[1];
          exStart = exceptIdx + 1;
          exIndent = parsedLines[exStart].indent;
          exEnd = exStart;
          while (exEnd < parsedLines.length && parsedLines[exEnd].indent >= exIndent) exEnd++;
        }
        try {
          execBlock(tStart, tIndent);
        } catch (err) {
          if (exStart >= 0) {
            if (exceptVar) vars[exceptVar] = err.message;
            execBlock(exStart, exIndent);
          }
        }
        idx = exEnd;
        continue;
      }

      if (stmt.startsWith('if ') || stmt === 'if:') {
        const chainStart = idx;
        let handled = false;
        while (idx < parsedLines.length && parsedLines[idx].indent === expectedIndent) {
          const b = parsedLines[idx];
          const bText = b.text;
          const isIf = idx === chainStart;
          const isElif = bText.startsWith('elif ');
          const isElse = bText.startsWith('else');
          if (idx > chainStart && !isElif && !isElse) break;
          let take = false;
          if (!handled) take = isElse ? true : Boolean(evalExpr(isIf ? bText.slice(3, -1) : bText.slice(5, -1), b.lineNo));
          const bStart = idx + 1;
          const bIndent = parsedLines[bStart].indent;
          let scan = bStart;
          while (scan < parsedLines.length && parsedLines[scan].indent >= bIndent) scan++;
          if (take) { handled = true; execBlock(bStart, bIndent); }
          idx = scan;
          if (isElse) break;
        }
        continue;
      }

      const idxAssign = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\[([^\]]+)\]\s*=\s*([\s\S]+)$/);
      if (idxAssign) {
        const [, objName, keyExpr, rhsExpr] = idxAssign;
        const k = evalExpr(keyExpr, curr.lineNo);
        const v = evalExpr(rhsExpr, curr.lineNo);
        if (vars[objName] instanceof PyDict) vars[objName].map[String(k)] = v;
        else vars[objName][k] = v;
        idx++;
        continue;
      }

      let eqIdx = -1;
      let q = null;
      let d = 0;
      for (let j = 0; j < stmt.length; j++) {
        const ch = stmt[j];
        if (q) { if (ch === q && stmt[j - 1] !== '\\') q = null; }
        else if (ch === '"' || ch === "'") q = ch;
        else if (ch === '(' || ch === '[' || ch === '{') d++;
        else if (ch === ')' || ch === ']' || ch === '}') d--;
        else if (d === 0 && ch === '=' && stmt[j + 1] !== '=' && !'!<>=+-*/%'.includes(stmt[j - 1])) { eqIdx = j; break; }
      }
      if (eqIdx > 0) {
        vars[stmt.slice(0, eqIdx).trim()] = evalExpr(stmt.slice(eqIdx + 1), curr.lineNo);
        idx++;
        continue;
      }

      evalExpr(stmt, curr.lineNo);
      idx++;
    }
    return idx;
  };

  try {
    execBlock(0, 0);
    return { ok: true, output: outLines.length > 0 ? outLines.join('\n') : '(Program ran successfully with no output)' };
  } catch (err) {
    return { ok: false, output: `Traceback (Day 11 API Sandbox):\n${err.message}` };
  }
}

export default function CertGenAIAgenticDay11({
  activeTab: rawTab = 'd11_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY11_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd11_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day11_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI & Sandbox states
  const [activeExerciseId, setActiveExerciseId] = useState(DAY11_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY11_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY11_SANDBOX_EXERCISES[0].defaultInput);
  const [sandboxResult, setSandboxResult] = useState(null);
  const [showExpectedBox, setShowExpectedBox] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [exerciseFilter, setExerciseFilter] = useState('All');
  const [openExerciseHints, setOpenExerciseHints] = useState({});
  const [openExerciseSols, setOpenExerciseSols] = useState({});
  const [showProjectCode, setShowProjectCode] = useState(false);
  const [openCodingQ, setOpenCodingQ] = useState({});
  const [openShortQ, setOpenShortQ] = useState(0);

  // Assignment & Quiz state
  const [assignmentUrl, setAssignmentUrl] = useState('');
  const [assignmentNotes, setAssignmentNotes] = useState('');
  const [assignmentStatus, setAssignmentStatus] = useState('');
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all');

  const isSectionCompleted = (secId) => {
    const key = `genai_agentic_ai:genai_agentic_m11:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m11:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m11:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try { localStorage.setItem('lms_cert_genai_day11_progress', JSON.stringify(next)); } catch { /* ignore */ }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m11', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY11_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day11Percent = Math.round((completedCount / DAY11_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch { /* ignore */ }
  };

  const activePreset = DAY11_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY11_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => setSandboxResult(runDay11PythonSimulator(sandboxCode, sandboxInputs));

  const handleResetSandbox = () => {
    setSandboxCode(activePreset.code);
    setSandboxInputs(activePreset.defaultInput);
    setSandboxResult(null);
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentUrl.trim() && !assignmentNotes.trim()) {
      setAssignmentStatus('error:Please enter your Smart Information Assistant Python code or paste a link before submitting.');
      return;
    }

    const studentId = session?.studentId || session?._id || session?.id || session?.accessCode || session?.username;
    if (session?.role === 'student' && studentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(studentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'genai_agentic_m11',
            tabId: 'd11_assignment',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 11 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day11_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch { /* ignore */ }

    markSectionDone('d11_assignment', true);
    setAssignmentStatus('success:Day 11 Assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY11_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY11_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day11_quiz', JSON.stringify({
        score: quizScore,
        total: DAY11_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch { /* ignore */ }
    markSectionDone('d11_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 11 Completion Bar */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY11_METADATA.module} • Day {DAY11_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 11 Completion: {completedCount} / {DAY11_SECTIONS.length} Sections ({day11Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY11_METADATA.duration} ({DAY11_METADATA.theoryHours} Theory + {DAY11_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day11Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION & OBJECTIVES */}
      {activeTab === 'd11_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Real-World Connectivity • {DAY11_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY11_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY11_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY11_METADATA.course} • Day {DAY11_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 11: {DAY11_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              Every modern AI chatbot and Agentic AI application talks to external services over HTTP APIs, exchanges structured JSON, handles network failures gracefully, and protects API keys inside `.env` environment variables. Today you bridge Python OOP with live external data!
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 10 &rarr; Day 11 Link:</strong> Day 10 = OOP Classes &amp; Assistant Hierarchy &bull; Day 11 = Connecting Python Objects to Real Web APIs, JSON &amp; `.env` Secrets.
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Globe} title="1. Introduction to APIs (Client-Server Communication)" subtitle="How apps talk over the internet and why REST APIs power Generative & Agentic AI." />
            <ApiFlowDiagram steps={API_INTRO_DATA.flowSteps} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.85rem' }}>
              {API_INTRO_DATA.cards.map((c) => (
                <div key={c.title} style={{ background: '#eff6ff', borderLeft: '4px solid #2563eb', borderRadius: '10px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '4px' }}>{c.title}</strong>
                  <span style={{ fontSize: '0.84rem', color: '#1e293b', lineHeight: 1.55 }}>{c.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Target} title="Day 11 Learning Objectives" subtitle="By the end of Day 11, you will be able to:" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
              {DAY11_OBJECTIVES.map((obj, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem 1rem' }}>
                  <span style={{ background: '#2563eb', color: '#ffffff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: '0.88rem', color: '#0f172a', fontWeight: 600 }}>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Compass} title="Day 11 Learning Sections (7 Steps)" subtitle="Select any section below or proceed sequentially." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY11_SECTIONS.map((sec) => {
                const done = isSectionCompleted(sec.id);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => goSection(sec.id)}
                    style={{
                      textAlign: 'left',
                      background: done ? '#f0fdf4' : '#f8fafc',
                      border: `1px solid ${done ? '#86efac' : '#e2e8f0'}`,
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>{sec.title}</span>
                    {done ? <CheckCircle size={16} color="#10b981" /> : <ArrowRight size={15} color="#64748b" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
            {openAITutor && (
              <button className="btn btn-outline" onClick={() => openAITutor('Explain REST APIs, HTTP GET vs POST, status codes, JSON, and .env variables with a weather API example.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d11_intro', 'd11_http_json')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: HTTP Methods, Status &amp; JSON <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: HTTP METHODS, STATUS CODES, JSON & PYTHON JSON MODULE */}
      {activeTab === 'd11_http_json' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Server} title="2. HTTP Methods & Request/Response Structure" subtitle="GET, POST, PUT, PATCH, and DELETE comparison for REST & AI endpoints." />
            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px', marginBottom: '1rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Method</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Purpose</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Request Body?</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Example</th>
                  </tr>
                </thead>
                <tbody>
                  {HTTP_METHODS_TABLE.map((row) => (
                    <tr key={row.method} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 800, fontFamily: 'monospace', color: '#1d4ed8' }}>{row.method}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#334155' }}>{row.purpose}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#475569' }}>{row.body}</td>
                      <td style={{ padding: '0.65rem 0.9rem', fontFamily: 'monospace', fontSize: '0.78rem', color: '#065f46' }}>{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Shield} title="3. Essential HTTP Status Codes (200 to 500)" subtitle="Always inspect status_code before parsing response data." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
              {HTTP_STATUS_CODES.map((sc) => {
                const bg = sc.kind === 'success' ? '#f0fdf4' : sc.kind === 'client' ? '#fffbeb' : '#fef2f2';
                const br = sc.kind === 'success' ? '#10b981' : sc.kind === 'client' ? '#d97706' : '#dc2626';
                const fg = sc.kind === 'success' ? '#166534' : sc.kind === 'client' ? '#92400e' : '#991b1b';
                return (
                  <div key={sc.code} style={{ background: bg, borderLeft: `4px solid ${br}`, borderRadius: '10px', padding: '0.9rem' }}>
                    <strong style={{ color: fg, fontSize: '0.92rem', fontFamily: 'monospace' }}>{sc.code}</strong>
                    <p style={{ margin: '0.25rem 0 0.2rem 0', fontSize: '0.82rem', color: '#0f172a', fontWeight: 600 }}>{sc.meaning}</p>
                    <span style={{ fontSize: '0.78rem', color: '#475569' }}>Ex: {sc.example}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Database} title="4. JSON Format & 5. Python json Module" subtitle="Nested objects, arrays, JSON vs Python dictionary rules, and json.loads / dumps / load / dump." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>Nested JSON Structure Example</strong>
                <CodeBlock title="sample.json" code={JSON_INTRO_DATA.sampleJson} language="json" />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem', overflowX: 'auto' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.91rem', display: 'block', marginBottom: '0.5rem' }}>JSON vs Python Dictionary</strong>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', color: '#0f172a' }}>
                      <th style={{ padding: '0.45rem', borderBottom: '1px solid #cbd5e1' }}>Rule</th>
                      <th style={{ padding: '0.45rem', borderBottom: '1px solid #cbd5e1' }}>JSON</th>
                      <th style={{ padding: '0.45rem', borderBottom: '1px solid #cbd5e1' }}>Python Dict</th>
                    </tr>
                  </thead>
                  <tbody>
                    {JSON_INTRO_DATA.jsonVsPyDict.map((r) => (
                      <tr key={r.feature} style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '0.45rem', fontWeight: 700 }}>{r.feature}</td>
                        <td style={{ padding: '0.45rem', color: '#0f766e' }}>{r.jsonCol}</td>
                        <td style={{ padding: '0.45rem', color: '#1d4ed8' }}>{r.pyCol}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {PYTHON_JSON_MODULE.map((m) => (
                <div key={m.fn} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#059669', fontFamily: 'monospace', fontSize: '0.94rem' }}>{m.fn}</strong>
                  <p style={{ margin: '0.25rem 0 0.45rem 0', fontSize: '0.82rem', color: '#334155' }}>{m.desc}</p>
                  <CodeBlock title="Python json Module" code={m.code} language="python" />
                  <OutputTerminal output={m.out} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d11_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d11_http_json', 'd11_requests_env_ai')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Requests, Errors, .env &amp; AI APIs <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: REQUESTS, ERROR HANDLING, ENV VARIABLES & AI APIs */}
      {activeTab === 'd11_requests_env_ai' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Globe} title="6. Python requests Module (GET, POST, Params, Headers, Timeout)" subtitle="Fetching and sending live JSON payloads reliably over HTTP." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {REQUESTS_EXAMPLES.map((ex) => (
                <div key={ex.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{ex.title}</strong>
                  <CodeBlock title="requests Demo" code={ex.code} language="python" />
                  <OutputTerminal output={ex.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {ex.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={AlertTriangle} title="7. API Error Handling (Timeout, Connection & Invalid JSON)" subtitle="Preventing crashes when networks drop or APIs return unexpected data." color="#d97706" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
              <CodeBlock title="Safe Error Handling" code={ERROR_HANDLING_DATA.code} language="python" />
              <OutputTerminal output={ERROR_HANDLING_DATA.output} />
              <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.8rem', color: '#334155', lineHeight: 1.55 }}>
                {ERROR_HANDLING_DATA.tips.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Key} title="8. Environment Variables (.env, python-dotenv, os.getenv & .gitignore)" subtitle="Never hardcode API keys inside .py files." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '0.9rem' }}>
              <CodeBlock title=".env" code={ENV_VARS_DATA.envFile} language="bash" />
              <CodeBlock title=".gitignore" code={ENV_VARS_DATA.gitignoreFile} language="bash" />
            </div>
            <CodeBlock title="app_secrets.py" code={ENV_VARS_DATA.pythonCode} language="python" />
            <OutputTerminal output={ENV_VARS_DATA.output} />
            <div style={{ ...IMPORTANT_NOTE_STYLE, marginTop: '0.85rem' }}>
              <ul style={{ margin: 0, paddingLeft: '1.15rem' }}>
                {ENV_VARS_DATA.whyRules.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Layers} title="9. APIs in Generative AI & Agentic AI (Mock Simulation)" subtitle="Understand prompts, Bearer tokens, and token counts without needing paid API credits." color="#059669" />
            <CodeBlock title="mock_llm_api.py" code={AI_API_SIMULATION_DATA.code} language="python" />
            <OutputTerminal output={AI_API_SIMULATION_DATA.output} />
            <ul style={{ margin: '0.6rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.82rem', color: '#334155', lineHeight: 1.55 }}>
              {AI_API_SIMULATION_DATA.steps.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d11_http_json')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: HTTP &amp; JSON
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d11_requests_env_ai', 'd11_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: API Sandbox &amp; 13 Exercises <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: INTERACTIVE API/JSON SANDBOX & 13 HANDS-ON EXERCISES */}
      {activeTab === 'd11_practice_sandbox' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Code} title="Interactive Python API, JSON & .env Sandbox" subtitle="Test simulated requests.get/post, json.loads/dumps, load_dotenv(), os.getenv() and try/except live in browser." color="#2563eb" />
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              {DAY11_SANDBOX_EXERCISES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleSelectExercise(ex)}
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    border: activeExerciseId === ex.id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                    background: activeExerciseId === ex.id ? '#eff6ff' : '#ffffff',
                    color: activeExerciseId === ex.id ? '#1d4ed8' : '#334155',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  {ex.title}
                </button>
              ))}
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                Simulated <code>input()</code> values (comma-separated, e.g., Madurai, Theni, Chennai, InvalidCity):
              </label>
              <input
                type="text"
                value={sandboxInputs}
                onChange={(e) => setSandboxInputs(e.target.value)}
                style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'monospace', fontSize: '0.84rem', marginBottom: '0.75rem', background: '#ffffff' }}
              />

              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                Python API Code Editor (Editable):
              </label>
              <textarea
                rows={11}
                value={sandboxCode}
                onChange={(e) => setSandboxCode(e.target.value)}
                spellCheck={false}
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  borderRadius: '10px',
                  border: '1px solid #1e293b',
                  background: '#0f172a',
                  color: '#f8fafc',
                  fontFamily: 'monospace',
                  fontSize: '0.85rem',
                  lineHeight: 1.55,
                  resize: 'vertical'
                }}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.75rem', alignItems: 'center' }}>
                <button type="button" onClick={handleRunSandbox} className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Play size={15} /> Run Code
                </button>
                <button type="button" onClick={handleResetSandbox} className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <RotateCcw size={15} /> Reset Code
                </button>
                <button
                  type="button"
                  onClick={() => setShowExpectedBox(prev => !prev)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {showExpectedBox ? <EyeOff size={14} /> : <Eye size={14} />}
                  {showExpectedBox ? 'Hide Expected Output' : 'View Expected Output'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy('d11_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd11_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd11_sandbox' ? 'Copied' : 'Copy for VS Code'}
                </button>
              </div>

              {sandboxResult && (
                <div style={{ marginTop: '0.85rem', background: '#0f172a', border: `1px solid ${sandboxResult.ok ? '#10b981' : '#ef4444'}`, borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ background: sandboxResult.ok ? '#064e3b' : '#7f1d1d', color: '#ffffff', fontSize: '0.74rem', fontWeight: 800, padding: '0.35rem 0.85rem', textTransform: 'uppercase' }}>
                    {sandboxResult.ok ? 'Output Console' : 'Error Message'}
                  </div>
                  <pre style={{ margin: 0, padding: '0.8rem 0.95rem', color: sandboxResult.ok ? '#34d399' : '#fca5a5', fontFamily: 'monospace', fontSize: '0.84rem', lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
                    {sandboxResult.output}
                  </pre>
                </div>
              )}

              {showExpectedBox && <OutputTerminal output={activePreset.expectedOutput} label="Expected Output (Default Preset)" />}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading icon={Cpu} title="11. Hands-On Exercises (5 Beginner • 5 Intermediate • 3 Challenge)" subtitle="Master JSON parsing, requests GET/POST, .env variables, and error handling." color="#059669" />
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['All', 'Beginner', 'Intermediate', 'Challenge'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setExerciseFilter(lvl)}
                    style={{
                      padding: '4px 11px',
                      borderRadius: '8px',
                      border: exerciseFilter === lvl ? '1.5px solid #059669' : '1px solid #cbd5e1',
                      background: exerciseFilter === lvl ? '#ecfdf5' : '#ffffff',
                      color: exerciseFilter === lvl ? '#065f46' : '#334155',
                      fontSize: '0.79rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.85rem' }}>
              {DAY11_EXERCISES.filter(e => exerciseFilter === 'All' || e.level === exerciseFilter).map((ex) => {
                const openHint = Boolean(openExerciseHints[ex.num]);
                const openSol = Boolean(openExerciseSols[ex.num]);
                return (
                  <div key={ex.num} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', marginBottom: '0.35rem' }}>
                      <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{ex.num}. {ex.title}</strong>
                      <span style={{
                        background: ex.level === 'Beginner' ? '#dcfce7' : ex.level === 'Intermediate' ? '#fef3c7' : '#f3e8ff',
                        color: ex.level === 'Beginner' ? '#166534' : ex.level === 'Intermediate' ? '#92400e' : '#6b21a8',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '2px 8px',
                        borderRadius: '999px'
                      }}>
                        {ex.level}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>{ex.problem}</p>
                    <div style={{ fontSize: '0.78rem', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.45rem 0.65rem', marginBottom: '0.55rem', fontFamily: 'monospace', color: '#059669', whiteSpace: 'pre-wrap' }}>
                      Expected:{'\n'}{ex.output}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => setOpenExerciseHints(prev => ({ ...prev, [ex.num]: !prev[ex.num] }))}
                        style={{ padding: '4px 9px', borderRadius: '7px', border: '1px solid #fcd34d', background: '#fffbeb', color: '#92400e', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer' }}
                      >
                        {openHint ? 'Hide Hint' : 'Hint'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenExerciseSols(prev => ({ ...prev, [ex.num]: !prev[ex.num] }))}
                        style={{ padding: '4px 10px', borderRadius: '7px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                      >
                        {openSol ? <EyeOff size={13} /> : <Eye size={13} />}
                        {openSol ? 'Hide Solution' : 'Reveal Solution'}
                      </button>
                    </div>
                    {openHint && (
                      <div style={{ marginTop: '0.45rem', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '7px', padding: '0.45rem 0.65rem', fontSize: '0.78rem', color: '#78350f' }}>
                        {ex.hint}
                      </div>
                    )}
                    {openSol && <CodeBlock title={`Exercise ${ex.num} Solution`} code={ex.solution} language="python" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d11_requests_env_ai')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Requests &amp; .env
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d11_practice_sandbox', 'd11_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Smart Weather Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL PROJECT — SMART WEATHER INFORMATION SYSTEM */}
      {activeTab === 'd11_project' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Cpu} title={`10. ${WEATHER_API_PROJECT.title}`} subtitle={WEATHER_API_PROJECT.subtitle} color="#7c3aed" />

            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>100% Free Public API:</strong> This project uses Open-Meteo&apos;s free geocoding and forecast endpoints—students can run it directly in VS Code with zero signup or paid API key required!
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginTop: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '0.4rem' }}>Application Requirements</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {WEATHER_API_PROJECT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Session Flow" output={WEATHER_API_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Output" output={WEATHER_API_PROJECT.expectedOutput} />
            </div>

            <button
              type="button"
              onClick={() => setShowProjectCode(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {showProjectCode ? <EyeOff size={15} /> : <Eye size={15} />}
              {showProjectCode ? 'Hide Project Solution' : 'View Smart Weather OOP Python Solution'}
            </button>

            {showProjectCode && (
              <div style={{ marginTop: '0.85rem' }}>
                <CodeBlock title="smart_weather_system.py" code={WEATHER_API_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Architecture Walkthrough:</strong>
                  <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {WEATHER_API_PROJECT.walkthrough.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d11_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Sandbox &amp; Exercises
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d11_project', 'd11_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Day 11 Assignment &amp; Assessment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: DAY 11 ASSIGNMENT & ASSESSMENT */}
      {activeTab === 'd11_assignment' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={PenTool} title={`13. ${DAY11_ASSIGNMENT.title}`} subtitle="Combine public API fetching, JSON storage, OOP classes, and try/except error handling." color="#d97706" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Assignment Checklist:</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {DAY11_ASSIGNMENT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Query Flow" output={DAY11_ASSIGNMENT.sampleInput} />
              <OutputTerminal label="Expected Result" output={DAY11_ASSIGNMENT.expectedOutput} />
            </div>

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 11 Assignment
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to info_assistant.py & screenshots"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your Smart Information Assistant Python code or API output here..."
                value={assignmentNotes}
                onChange={(e) => setAssignmentNotes(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem', fontFamily: 'monospace' }}
              />
              <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Send size={15} /> Submit Assignment &amp; Mark Done
              </button>
              {assignmentStatus && (
                <div style={{
                  marginTop: '0.7rem',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '8px',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  background: assignmentStatus.startsWith('success:') ? '#dcfce7' : '#fee2e2',
                  color: assignmentStatus.startsWith('success:') ? '#166534' : '#991b1b'
                }}>
                  {assignmentStatus.split(':').slice(1).join(':')}
                </div>
              )}
            </form>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={HelpCircle} title="12. Knowledge Assessment: 5 Short-Answer & 3 Coding Questions" subtitle="Review APIs, JSON, status codes, and .env security before taking the quiz." color="#7c3aed" />
            <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1.15rem' }}>
              {DAY11_SHORT_ANSWERS.map((item, idx) => {
                const open = openShortQ === idx;
                return (
                  <div key={item.q} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenShortQ(open ? -1 : idx)}
                      style={{ width: '100%', textAlign: 'left', padding: '0.8rem 1rem', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 800, color: '#0f172a', fontSize: '0.89rem' }}
                    >
                      <span>{item.q}</span>
                      {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {open && (
                      <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid #e2e8f0', background: '#ffffff', fontSize: '0.85rem', color: '#334155', lineHeight: 1.55 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <strong style={{ color: '#0f172a', fontSize: '0.94rem', display: 'block', marginBottom: '0.6rem' }}>
              3 Assessment Coding Questions
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem' }}>
              {DAY11_CODING_QUESTIONS.map((cq) => {
                const open = Boolean(openCodingQ[cq.num]);
                return (
                  <div key={cq.num} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                    <strong style={{ color: '#1d4ed8', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Q{cq.num}. {cq.title}</strong>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155' }}>{cq.problem}</p>
                    <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.4rem 0.6rem', fontSize: '0.77rem', fontFamily: 'monospace', color: '#059669', marginBottom: '0.5rem', whiteSpace: 'pre-wrap' }}>
                      Expected:{'\n'}{cq.output}
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenCodingQ(prev => ({ ...prev, [cq.num]: !prev[cq.num] }))}
                      style={{ padding: '4px 10px', borderRadius: '7px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      {open ? <EyeOff size={13} /> : <Eye size={13} />}
                      {open ? 'Hide Solution' : 'View Solution'}
                    </button>
                    {open && <CodeBlock title={`Solution Q${cq.num}`} code={cq.solution} language="python" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d11_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Smart Weather Project
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d11_assignment', 'd11_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 10-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 10-MCQ QUIZ & DAY 11 SUMMARY */}
      {activeTab === 'd11_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading icon={CheckCircle} title="12. Knowledge Assessment: 10-MCQ Quiz" subtitle="Answers remain hidden until submitted. Submit to view score, explanations, or retry." color="#2563eb" />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY11_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY11_MCQS.length}
                </div>
              )}
            </div>

            {quizSubmitted && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1.1rem' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('all')}
                    style={{ padding: '4px 11px', borderRadius: '7px', border: reviewFilter === 'all' ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: reviewFilter === 'all' ? '#eff6ff' : '#ffffff', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    All Questions (10)
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('incorrect')}
                    style={{ padding: '4px 11px', borderRadius: '7px', border: reviewFilter === 'incorrect' ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: reviewFilter === 'incorrect' ? '#fee2e2' : '#ffffff', color: '#991b1b', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    Review Incorrect Only ({DAY11_MCQS.length - quizScore})
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                    setReviewFilter('all');
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#0f172a', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '5px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  <RotateCcw size={14} /> Retry Quiz
                </button>
              </div>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
              {DAY11_MCQS.map((item, qIdx) => {
                const picked = quizAnswers[qIdx];
                const isWrong = quizSubmitted && picked !== item.ans;
                if (quizSubmitted && reviewFilter === 'incorrect' && !isWrong) return null;

                return (
                  <div key={qIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem 1.15rem' }}>
                    <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.93rem', marginBottom: '0.65rem' }}>
                      {qIdx + 1}. {item.q}
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem' }}>
                      {item.opts.map((opt, oIdx) => {
                        const isSel = picked === oIdx;
                        let bg = '#ffffff';
                        let br = '#cbd5e1';
                        let col = '#0f172a';
                        if (quizSubmitted) {
                          if (oIdx === item.ans) {
                            bg = '#dcfce7'; br = '#16a34a'; col = '#14532d';
                          } else if (isSel) {
                            bg = '#fee2e2'; br = '#dc2626'; col = '#991b1b';
                          }
                        } else if (isSel) {
                          bg = '#eff6ff'; br = '#2563eb'; col = '#1d4ed8';
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                            style={{
                              textAlign: 'left',
                              padding: '0.55rem 0.85rem',
                              borderRadius: '8px',
                              border: `1.5px solid ${br}`,
                              background: bg,
                              color: col,
                              fontSize: '0.86rem',
                              fontWeight: isSel || (quizSubmitted && oIdx === item.ans) ? 700 : 500,
                              cursor: quizSubmitted ? 'default' : 'pointer'
                            }}
                          >
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div style={{ marginTop: '0.65rem', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.55rem 0.8rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>
                        <strong style={{ color: picked === item.ans ? '#15803d' : '#b91c1c' }}>
                          {picked === item.ans ? 'Correct' : `Incorrect (Correct Option: ${String.fromCharCode(65 + item.ans)})`} &mdash;
                        </strong>{' '}
                        {item.exp}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted && (
              <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                {answeredCount < DAY11_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY11_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY11_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY11_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY11_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY11_MCQS.length})
                </button>
              </div>
            )}
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Lightbulb} title="14. Day 11 Summary & Revision Questions" subtitle="API flow, key concepts, common mistakes, and revision prompts." color="#059669" />
            <ApiFlowDiagram steps={API_INTRO_DATA.flowSteps} title="API Request & Response Flow Recap" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Concepts</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY11_SUMMARY.keyConcepts.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
                  <AlertTriangle size={16} /> Common Mistakes
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY11_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <CodeBlock title="Important Day 11 API + JSON + .env Syntax" code={DAY11_SUMMARY.importantSyntax} language="python" />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Questions:</strong>
              <ol style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY11_SUMMARY.revisionQuestions.map((rq) => <li key={rq}>{rq}</li>)}
              </ol>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d11_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Assessment
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d11_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d11_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d11_quiz_summary') ? 'Day 11 Completed' : 'Mark Day 11 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
