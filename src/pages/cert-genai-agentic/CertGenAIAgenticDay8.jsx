import React, { useState } from 'react';
import {
  CheckCircle, Cpu, Layers, Code, Database, Type, Terminal, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check, Search,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target, Award,
  RotateCcw, Send, Play, Eye, EyeOff, Compass
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY8_SECTIONS,
  DAY8_METADATA,
  DAY8_OBJECTIVES,
  DICT_INTRO_BASICS,
  DICT_CRUD_EXAMPLES,
  DICT_METHODS_10,
  ADVANCED_DICT_EXAMPLES,
  STRING_BASICS_EXAMPLES,
  STRING_METHODS_14,
  STRING_FORMATTING_DATA,
  CUSTOMER_MANAGER_PROJECT
} from './day8Data';
import {
  DAY8_SANDBOX_EXERCISES,
  DAY8_EXERCISES,
  DAY8_MCQS,
  DAY8_SHORT_ANSWERS,
  DAY8_CODING_QUESTIONS,
  DAY8_ASSIGNMENT,
  DAY8_SUMMARY
} from './day8PracticeData';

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

class PyTuple {
  constructor(items) { this.items = items; }
}
class PyDict {
  constructor(entries = []) {
    this.map = {};
    entries.forEach(([k, v]) => { this.map[String(k)] = v; });
  }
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

function formatPyRepr(v) {
  if (typeof v === 'string') return `'${v}'`;
  return formatPyValue(v);
}

function formatPyValue(val) {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (val instanceof PyTuple) {
    const inner = val.items.map(formatPyRepr).join(', ');
    return val.items.length === 1 ? `(${inner},)` : `(${inner})`;
  }
  if (val instanceof PyDict) {
    const pairs = Object.entries(val.map).map(([k, v]) => `'${k}': ${formatPyRepr(v)}`);
    return `{${pairs.join(', ')}}`;
  }
  if (Array.isArray(val)) return `[${val.map(formatPyRepr).join(', ')}]`;
  if (typeof val === 'number') return Object.is(val, -0) ? '0' : String(val);
  return String(val);
}

function findTopLevelToken(expr, tokens, rightToLeft = false) {
  const indices = [];
  let depth = 0;
  let quote = null;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) {
      if (ch === quote && expr[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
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
        if (tok === '*' && (expr[idx + 1] === '*' || expr[idx - 1] === '*')) continue;
        if ((tok === '<' || tok === '>') && expr[idx + 1] === '=') continue;
        if ((tok === '+' || tok === '-') && idx === 0) continue;
        if ((tok === '+' || tok === '-') && /[+\-*/%<=([]/.test(expr.slice(0, idx).trim().slice(-1))) continue;
        return { op: tok, idx };
      }
    }
  }
  return null;
}

// Find top-level chained call/subscript at the end of an expression: e.g. s.strip().title() or customers["C02"]["name"]
function findTrailingOp(expr) {
  let depth = 0;
  let quote = null;
  for (let i = expr.length - 1; i >= 0; i--) {
    const ch = expr[i];
    if (quote) {
      if (ch === quote && expr[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === ')' || ch === ']' || ch === '}') depth++;
    else if (ch === '(' || ch === '[' || ch === '{') depth--;
    else if (depth === 0 && ch === '.' && i > 0) {
      const right = expr.slice(i + 1).trim();
      const left = expr.slice(0, i).trim();
      // Ignore decimal floats like 2499.567
      if (!/^\d+$/.test(left) || !/^\d+$/.test(right)) {
        return { kind: 'dot', left, right };
      }
    }
  }
  return null;
}

function runDay8PythonSimulator(source, simInputsRaw) {
  const inputsQueue = simInputsRaw.split(',').map(s => s.trim());
  let inputIdx = 0;
  const env = {};
  const outLines = [];
  let totalSteps = 0;
  const MAX_STEPS = 2000;

  const stripComment = (line) => {
    let q = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) {
        if (ch === q && line[i - 1] !== '\\') q = null;
      } else if (ch === '"' || ch === "'") q = ch;
      else if (ch === '#') return line.slice(0, i);
    }
    return line;
  };

  // Merge multiline dicts / expressions cleanly
  const mergeMultiline = (rawSrc) => {
    const out = [];
    let buffer = '';
    let baseIndent = 0;
    let startLine = 1;
    let braceDepth = 0;
    let inTriple = false;
    const rawLines = rawSrc.split('\n');

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i];
      if (line.includes('"""')) {
        const parts = line.split('"""');
        if (parts.length % 2 === 0) inTriple = !inTriple;
      }
      const clean = inTriple ? line : stripComment(line);
      if (!clean.trim() && braceDepth === 0) continue;

      if (braceDepth === 0) {
        baseIndent = clean.search(/\S/);
        startLine = i + 1;
        buffer = clean.trim();
      } else {
        buffer += ' ' + clean.trim();
      }

      let q = null;
      for (let j = 0; j < clean.length; j++) {
        const c = clean[j];
        if (q) { if (c === q && clean[j - 1] !== '\\') q = null; }
        else if (c === '"' || c === "'") q = c;
        else if (c === '{' || c === '[' || c === '(') braceDepth++;
        else if (c === '}' || c === ']' || c === ')') braceDepth--;
      }

      if (braceDepth <= 0) {
        braceDepth = 0;
        if (buffer.trim()) out.push({ lineNo: startLine, indent: baseIndent < 0 ? 0 : baseIndent, text: buffer.trim() });
        buffer = '';
      }
    }
    return out;
  };

  const applyMethod = (target, method, args, lineNo) => {
    if (typeof target === 'string') {
      if (method === 'upper') return target.toUpperCase();
      if (method === 'lower') return target.toLowerCase();
      if (method === 'title') return target.replace(/\b\w/g, c => c.toUpperCase());
      if (method === 'capitalize') return target.length ? target[0].toUpperCase() + target.slice(1).toLowerCase() : '';
      if (method === 'strip') return target.trim();
      if (method === 'replace') return target.split(String(args[0])).join(String(args[1]));
      if (method === 'split') return args.length ? target.split(String(args[0])) : target.trim().split(/\s+/);
      if (method === 'join') return args[0].map(String).join(target);
      if (method === 'find') return target.indexOf(String(args[0]));
      if (method === 'count') return target.split(String(args[0])).length - 1;
      if (method === 'startswith') return target.startsWith(String(args[0]));
      if (method === 'endswith') return target.endsWith(String(args[0]));
      if (method === 'isalpha') return target.length > 0 && /^[A-Za-z]+$/.test(target);
      if (method === 'isdigit') return target.length > 0 && /^[0-9]+$/.test(target);
      if (method === 'format') {
        let k = 0;
        return target.replace(/\{\}/g, () => formatPyValue(args[k++]));
      }
    }
    if (target instanceof PyDict) {
      if (method === 'keys') return Object.keys(target.map);
      if (method === 'values') return Object.values(target.map);
      if (method === 'items') return Object.entries(target.map).map(([k, v]) => new PyTuple([k, v]));
      if (method === 'get') {
        const key = String(args[0]);
        return key in target.map ? target.map[key] : (args.length > 1 ? args[1] : null);
      }
      if (method === 'update') {
        if (args[0] instanceof PyDict) Object.assign(target.map, args[0].map);
        return null;
      }
      if (method === 'pop') {
        const key = String(args[0]);
        if (!(key in target.map)) {
          if (args.length > 1) return args[1];
          throw new Error(`KeyError on line ${lineNo}: '${key}'`);
        }
        const val = target.map[key];
        delete target.map[key];
        return val;
      }
      if (method === 'popitem') {
        const keys = Object.keys(target.map);
        const lastKey = keys[keys.length - 1];
        const val = target.map[lastKey];
        delete target.map[lastKey];
        return new PyTuple([lastKey, val]);
      }
      if (method === 'clear') { target.map = {}; return null; }
      if (method === 'copy') return new PyDict(Object.entries(target.map));
      if (method === 'setdefault') {
        const key = String(args[0]);
        if (!(key in target.map)) target.map[key] = args.length > 1 ? args[1] : null;
        return target.map[key];
      }
    }
    throw new Error(`AttributeError on line ${lineNo}: unsupported method '${method}'`);
  };

  const evalExpr = (rawExpr, lineNo) => {
    const expr = rawExpr.trim();
    if (!expr) throw new Error(`SyntaxError on line ${lineNo}: invalid syntax`);

    const orHit = findTopLevelToken(expr, ['or'], false);
    if (orHit) {
      const l = evalExpr(expr.slice(0, orHit.idx), lineNo);
      return l ? l : evalExpr(expr.slice(orHit.idx + 2), lineNo);
    }

    const andHit = findTopLevelToken(expr, ['and'], false);
    if (andHit) {
      const l = evalExpr(expr.slice(0, andHit.idx), lineNo);
      return !l ? l : evalExpr(expr.slice(andHit.idx + 3), lineNo);
    }

    if (expr.startsWith('not ') || expr.startsWith('not(')) return !evalExpr(expr.slice(3), lineNo);

    const cmpHit = findTopLevelToken(expr, ['not in', 'is not', '==', '!=', '>=', '<=', '>', '<', 'in', 'is'], false);
    if (cmpHit) {
      const l = evalExpr(expr.slice(0, cmpHit.idx), lineNo);
      const r = evalExpr(expr.slice(cmpHit.idx + cmpHit.op.length), lineNo);
      if (cmpHit.op === '==') return l === r;
      if (cmpHit.op === '!=') return l !== r;
      if (cmpHit.op === '>') return l > r;
      if (cmpHit.op === '<') return l < r;
      if (cmpHit.op === '>=') return l >= r;
      if (cmpHit.op === '<=') return l <= r;
      if (cmpHit.op === 'in') {
        if (r instanceof PyDict) return String(l) in r.map;
        if (typeof r === 'string') return r.includes(String(l));
        return Array.isArray(r) && r.includes(l);
      }
      if (cmpHit.op === 'not in') {
        if (r instanceof PyDict) return !(String(l) in r.map);
        if (typeof r === 'string') return !r.includes(String(l));
        return !(Array.isArray(r) && r.includes(l));
      }
      return cmpHit.op === 'is' ? l === r : l !== r;
    }

    const addHit = findTopLevelToken(expr, ['+', '-'], true);
    if (addHit) {
      const l = evalExpr(expr.slice(0, addHit.idx), lineNo);
      const r = evalExpr(expr.slice(addHit.idx + 1), lineNo);
      return addHit.op === '+' ? l + r : l - r;
    }

    const mulHit = findTopLevelToken(expr, ['//', '*', '/', '%'], true);
    if (mulHit) {
      const l = evalExpr(expr.slice(0, mulHit.idx), lineNo);
      const r = evalExpr(expr.slice(mulHit.idx + mulHit.op.length), lineNo);
      if (mulHit.op === '*') {
        if (typeof l === 'string' && typeof r === 'number') return l.repeat(Math.max(0, r));
        return l * r;
      }
      if (r === 0) throw new Error(`ZeroDivisionError on line ${lineNo}: division by zero`);
      if (mulHit.op === '/') return l / r;
      if (mulHit.op === '//') return Math.floor(l / r);
      return ((l % r) + r) % r;
    }

    // Chained dot method call: e.g. raw.strip().title()
    const dotHit = findTrailingOp(expr);
    if (dotHit) {
      const mCall = dotHit.right.match(/^([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
      if (mCall) {
        const targetVal = evalExpr(dotHit.left, lineNo);
        const args = mCall[2].trim() ? splitTopLevelArgs(mCall[2]).map(a => evalExpr(a, lineNo)) : [];
        return applyMethod(targetVal, mCall[1], args, lineNo);
      }
    }

    // Dict literal or Dict comprehension { ... }
    if (expr.startsWith('{') && expr.endsWith('}')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return new PyDict([]);
      const compMatch = inner.match(/^(.+?):(.+?)\s+for\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([\s\S]+)$/);
      if (compMatch) {
        const [, kExpr, vExpr, loopVar, iterExpr] = compMatch;
        const seq = evalExpr(iterExpr, lineNo);
        const res = new PyDict([]);
        const prev = env[loopVar];
        for (const item of seq) {
          env[loopVar] = item;
          res.map[String(evalExpr(kExpr, lineNo))] = evalExpr(vExpr, lineNo);
        }
        if (prev !== undefined) env[loopVar] = prev;
        else delete env[loopVar];
        return res;
      }
      const pairs = splitTopLevelArgs(inner).map(pair => {
        const parts = splitTopLevelArgs(pair, ':');
        return [evalExpr(parts[0], lineNo), evalExpr(parts[1], lineNo)];
      });
      return new PyDict(pairs);
    }

    // List literal
    if (expr.startsWith('[') && expr.endsWith(']')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevelArgs(inner).map(a => evalExpr(a, lineNo));
    }

    // Nested/chained subscripting: customers["C02"]["name"] or word[0:3]
    if (expr.endsWith(']')) {
      let depth = 0;
      let openIdx = -1;
      for (let i = expr.length - 1; i >= 0; i--) {
        if (expr[i] === ']') depth++;
        else if (expr[i] === '[') {
          depth--;
          if (depth === 0) { openIdx = i; break; }
        }
      }
      if (openIdx > 0) {
        const base = evalExpr(expr.slice(0, openIdx), lineNo);
        const spec = expr.slice(openIdx + 1, -1).trim();
        if (base instanceof PyDict) {
          const k = String(evalExpr(spec, lineNo));
          if (!(k in base.map)) throw new Error(`KeyError on line ${lineNo}: '${k}'`);
          return base.map[k];
        }
        if (spec.includes(':')) {
          const [sStr, eStr] = spec.split(':');
          const len = base.length;
          let s = sStr.trim() ? evalExpr(sStr, lineNo) : 0;
          let e = eStr.trim() ? evalExpr(eStr, lineNo) : len;
          if (s < 0) s = Math.max(0, len + s);
          if (e < 0) e = Math.max(0, len + e);
          return base.slice(s, e);
        }
        let idx = evalExpr(spec, lineNo);
        if (idx < 0) idx = base.length + idx;
        return base[idx];
      }
    }

    // Parentheses
    if (expr.startsWith('(') && expr.endsWith(')')) {
      return evalExpr(expr.slice(1, -1), lineNo);
    }

    // Strings & f-strings (with :.2f support)
    if ((expr.startsWith('"') && expr.endsWith('"') && expr.length >= 2) || (expr.startsWith("'") && expr.endsWith("'") && expr.length >= 2)) {
      return expr.slice(1, -1);
    }
    if (((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) && expr.length >= 3) {
      return expr.slice(2, -1).replace(/\{([^}]+)\}/g, (_, sub) => {
        const fmtMatch = sub.match(/^(.+?):\.(\d+)f$/);
        if (fmtMatch) {
          const num = Number(evalExpr(fmtMatch[1], lineNo));
          return num.toFixed(parseInt(fmtMatch[2], 10));
        }
        return formatPyValue(evalExpr(sub, lineNo));
      });
    }

    if (expr === 'True') return true;
    if (expr === 'False') return false;
    if (expr === 'None') return null;
    if (/^-?\d+$/.test(expr)) return parseInt(expr, 10);
    if (/^-?\d+\.\d+$/.test(expr)) return parseFloat(expr);

    // Built-ins
    const callMatch = expr.match(/^(print|input|int|float|str|bool|len|sum|round|list|range)\(([\s\S]*)\)$/);
    if (callMatch) {
      const fn = callMatch[1];
      const args = callMatch[2].trim() ? splitTopLevelArgs(callMatch[2]).map(a => evalExpr(a, lineNo)) : [];
      if (fn === 'print') { outLines.push(args.map(formatPyValue).join(' ')); return null; }
      if (fn === 'input') {
        const promptText = args[0] ? String(args[0]) : '';
        const provided = inputsQueue[inputIdx] !== undefined ? inputsQueue[inputIdx] : 'C01';
        inputIdx++;
        if (promptText) outLines.push(`${promptText}${provided}`);
        return String(provided);
      }
      if (fn === 'int') return parseInt(String(args[0]), 10);
      if (fn === 'float') return parseFloat(String(args[0]));
      if (fn === 'str') return formatPyValue(args[0]);
      if (fn === 'bool') return Boolean(args[0]);
      if (fn === 'len') return args[0] instanceof PyDict ? Object.keys(args[0].map).length : args[0].length;
      if (fn === 'sum') return args[0].reduce((a, b) => a + b, 0);
      if (fn === 'round') { const f = 10 ** (args[1] ?? 0); return Math.round(args[0] * f) / f; }
      if (fn === 'list') return [...args[0]];
      if (fn === 'range') {
        const [st, sp, step] = args.length === 1 ? [0, args[0], 1] : args.length === 2 ? [args[0], args[1], 1] : args;
        const arr = [];
        for (let k = st; step > 0 ? k < sp : k > sp; k += step) arr.push(k);
        return arr;
      }
    }

    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) {
      if (!(expr in env)) throw new Error(`NameError on line ${lineNo}: name '${expr}' is not defined`);
      return env[expr];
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
      if (++totalSteps > MAX_STEPS) throw new Error(`ExecutionLimit: exceeded ${MAX_STEPS} steps`);
      const stmt = curr.text;

      if (stmt.startsWith('del ')) {
        const m = stmt.slice(4).trim().match(/^([A-Za-z_][A-Za-z0-9_]*)\[([^\]]+)\]$/);
        if (m && env[m[1]] instanceof PyDict) {
          delete env[m[1]].map[String(evalExpr(m[2], curr.lineNo))];
        }
        idx++;
        continue;
      }

      if (stmt.startsWith('for ')) {
        const m = stmt.slice(4, -1).match(/^(.+?)\s+in\s+([\s\S]+)$/);
        const loopVars = splitTopLevelArgs(m[1]);
        const seqVal = evalExpr(m[2], curr.lineNo);
        const items = seqVal instanceof PyDict ? Object.keys(seqVal.map) : seqVal;
        const bodyStart = idx + 1;
        const bIndent = parsedLines[bodyStart].indent;
        let scan = bodyStart;
        while (scan < parsedLines.length && parsedLines[scan].indent >= bIndent) scan++;
        for (const item of items) {
          if (loopVars.length > 1 && item instanceof PyTuple) {
            loopVars.forEach((v, k) => { env[v] = item.items[k]; });
          } else {
            env[loopVars[0]] = item;
          }
          execBlock(bodyStart, bIndent);
        }
        idx = scan;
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
          const bodyStart = idx + 1;
          const bIndent = parsedLines[bodyStart].indent;
          let scan = bodyStart;
          while (scan < parsedLines.length && parsedLines[scan].indent >= bIndent) scan++;
          if (take) { handled = true; execBlock(bodyStart, bIndent); }
          idx = scan;
          if (isElse) break;
        }
        continue;
      }

      // Dict/List index assignment: d["key"] = val
      const idxAssign = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\[([^\]]+)\]\s*=\s*([\s\S]+)$/);
      if (idxAssign) {
        const [, name, kExpr, rhs] = idxAssign;
        const container = env[name];
        if (typeof container === 'string') {
          throw new Error(`TypeError on line ${curr.lineNo}: 'str' object does not support item assignment`);
        }
        const keyVal = evalExpr(kExpr, curr.lineNo);
        const rVal = evalExpr(rhs, curr.lineNo);
        if (container instanceof PyDict) container.map[String(keyVal)] = rVal;
        else container[keyVal] = rVal;
        idx++;
        continue;
      }

      let eqIdx = -1;
      let q = null;
      let depth = 0;
      for (let j = 0; j < stmt.length; j++) {
        const ch = stmt[j];
        if (q) { if (ch === q && stmt[j - 1] !== '\\') q = null; }
        else if (ch === '"' || ch === "'") q = ch;
        else if (ch === '(' || ch === '[' || ch === '{') depth++;
        else if (ch === ')' || ch === ']' || ch === '}') depth--;
        else if (depth === 0 && ch === '=' && stmt[j + 1] !== '=' && !'!<>=+-*/%'.includes(stmt[j - 1])) { eqIdx = j; break; }
      }

      if (eqIdx > 0) {
        env[stmt.slice(0, eqIdx).trim()] = evalExpr(stmt.slice(eqIdx + 1), curr.lineNo);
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
    return { ok: false, output: `Traceback (Day 8 Sandbox):\n${err.message}` };
  }
}

export default function CertGenAIAgenticDay8({
  activeTab: rawTab = 'd8_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY8_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd8_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day8_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI & Sandbox states
  const [strFilter, setStrFilter] = useState('');
  const [activeExerciseId, setActiveExerciseId] = useState(DAY8_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY8_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY8_SANDBOX_EXERCISES[0].defaultInput);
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
    const key = `genai_agentic_ai:genai_agentic_m8:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m8:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m8:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try {
          localStorage.setItem('lms_cert_genai_day8_progress', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m8', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY8_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day8Percent = Math.round((completedCount / DAY8_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const activePreset = DAY8_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY8_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => setSandboxResult(runDay8PythonSimulator(sandboxCode, sandboxInputs));

  const handleResetSandbox = () => {
    setSandboxCode(activePreset.code);
    setSandboxInputs(activePreset.defaultInput);
    setSandboxResult(null);
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentUrl.trim() && !assignmentNotes.trim()) {
      setAssignmentStatus('error:Please enter your Python code/answers or paste a link before submitting.');
      return;
    }

    const studentId = session?.studentId || session?._id || session?.id || session?.accessCode || session?.username;
    if (session?.role === 'student' && studentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(studentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'genai_agentic_m8',
            tabId: 'd8_assignment',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 8 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day8_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch {
      // ignore
    }

    markSectionDone('d8_assignment', true);
    setAssignmentStatus('success:Day 8 Assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY8_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY8_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day8_quiz', JSON.stringify({
        score: quizScore,
        total: DAY8_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch {
      // ignore
    }
    markSectionDone('d8_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 8 Completion Bar */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY8_METADATA.module} • Day {DAY8_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 8 Completion: {completedCount} / {DAY8_SECTIONS.length} Sections ({day8Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY8_METADATA.duration} ({DAY8_METADATA.theoryHours} Theory + {DAY8_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day8Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION & OBJECTIVES */}
      {activeTab === 'd8_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Beginner Friendly • {DAY8_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY8_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY8_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY8_METADATA.course} • Day {DAY8_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 8: {DAY8_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              Yesterday in Day 7 you used position-based lists, tuples, and unique sets. Today in Day 8, you learn key-value Dictionaries and real-world String manipulation—the exact foundation behind JSON records, AI API payloads, and prompt text cleaning.
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 7 &rarr; Day 8 Link:</strong> Day 7 = Lists, Tuples &amp; Sets &bull; Day 8 = Labeled Key-Value Dictionaries &amp; String Processing.
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Target} title="Day 8 Learning Objectives" subtitle="By the end of Day 8, you will be able to:" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
              {DAY8_OBJECTIVES.map((obj, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem 1rem' }}>
                  <span style={{ background: '#2563eb', color: '#ffffff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 600 }}>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Compass} title="Day 8 Learning Sections (7 Steps)" subtitle="Select any section below or proceed sequentially." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY8_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Explain Python dictionaries and string methods with an Indian customer directory example.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d8_intro', 'd8_dicts')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Python Dictionaries <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: PYTHON DICTIONARIES, METHODS & ADVANCED CONCEPTS */}
      {activeTab === 'd8_dicts' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Database} title="1. Introduction to Python Dictionaries" subtitle="Key-value storage, creation, lookup, updates, additions, and deletions." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              {DICT_INTRO_BASICS.map((b) => (
                <div key={b.title} style={{ background: '#eff6ff', borderLeft: '4px solid #2563eb', borderRadius: '10px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '4px' }}>{b.title}</strong>
                  <span style={{ fontSize: '0.84rem', color: '#1e293b', lineHeight: 1.5 }}>{b.desc}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {DICT_CRUD_EXAMPLES.map((ex) => (
                <div key={ex.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{ex.title}</strong>
                  <CodeBlock title="Dictionary CRUD" code={ex.code} language="python" />
                  <OutputTerminal output={ex.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {ex.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Layers} title="2. Ten Essential Dictionary Methods" subtitle="keys, values, items, get, update, pop, popitem, setdefault, copy, and clear." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.85rem' }}>
              {DICT_METHODS_10.map((m) => (
                <div key={m.fn} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.9rem' }}>
                  <strong style={{ color: '#6d28d9', fontFamily: 'monospace', fontSize: '0.94rem' }}>{m.fn}</strong>
                  <p style={{ margin: '0.2rem 0 0.45rem 0', fontSize: '0.82rem', color: '#334155' }}>{m.desc}</p>
                  <CodeBlock title="Method Demo" code={m.code} language="python" />
                  <OutputTerminal output={m.out} />
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Code} title="3. Advanced Dictionary Concepts" subtitle="Nested dicts, key checks, loops, lists of dictionaries, and dict comprehensions." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.9rem' }}>
              {ADVANCED_DICT_EXAMPLES.map((ad) => (
                <div key={ad.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{ad.title}</strong>
                  <CodeBlock title="Advanced Dict" code={ad.code} language="python" />
                  <OutputTerminal output={ad.output} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d8_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d8_dicts', 'd8_strings')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Python Strings &amp; Formatting <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: PYTHON STRINGS, METHODS & FORMATTING */}
      {activeTab === 'd8_strings' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Type} title="4. Introduction to Python Strings" subtitle="Quotes, multiline strings, indexing, slicing, concatenation, repetition, and immutability." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {STRING_BASICS_EXAMPLES.map((s) => (
                <div key={s.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{s.title}</strong>
                  <CodeBlock title="Python Strings" code={s.code} language="python" />
                  <OutputTerminal output={s.output} />
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '0.85rem' }}>
              <SectionHeading icon={Code} title="5. Fourteen Essential String Methods" subtitle="Search and filter text-cleaning, splitting, joining, and validation methods." color="#059669" />
              <div style={{ position: 'relative', minWidth: '215px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter 14 methods..."
                  value={strFilter}
                  onChange={(e) => setStrFilter(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.83rem' }}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: '0.75rem' }}>
              {STRING_METHODS_14.filter(m =>
                `${m.fn} ${m.desc} ${m.ex}`.toLowerCase().includes(strFilter.trim().toLowerCase())
              ).map((m) => (
                <div key={m.fn} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#059669', fontFamily: 'monospace', fontSize: '0.94rem', display: 'block', marginBottom: '3px' }}>{m.fn}</strong>
                  <span style={{ fontSize: '0.8rem', color: '#475569', display: 'block', marginBottom: '0.45rem' }}>{m.desc}</span>
                  <div style={{ background: '#0f172a', color: '#f8fafc', borderRadius: '7px', padding: '0.45rem 0.6rem', fontFamily: 'monospace', fontSize: '0.77rem' }}>
                    <div>{m.ex}</div>
                    <div style={{ color: '#34d399', marginTop: '2px' }}>&rarr; {m.out}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Layers} title="6. String Formatting (f-strings & .format())" subtitle="Insert dynamic numbers, decimals, and dictionary values cleanly." color="#7c3aed" />
            <CodeBlock title="String Formatting" code={STRING_FORMATTING_DATA.code} language="python" />
            <OutputTerminal output={STRING_FORMATTING_DATA.output} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d8_dicts')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Dictionaries
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d8_strings', 'd8_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Sandbox &amp; 13 Exercises <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: INTERACTIVE SANDBOX & 13 HANDS-ON EXERCISES */}
      {activeTab === 'd8_practice_sandbox' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Terminal} title="Interactive Python Dictionaries & Strings Sandbox" subtitle="Practice dict CRUD, get(), nested dicts, comprehensions, string methods, and formatting live." color="#2563eb" />
            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>VS Code Workflow:</strong> Save your code in <code>dicts_strings.py</code>, press <strong>Ctrl+S</strong>, and run <code>python dicts_strings.py</code> in Terminal (<strong>Ctrl+`</strong>).
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1rem 0' }}>
              {DAY8_SANDBOX_EXERCISES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleSelectExercise(ex)}
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    border: activeExerciseId === ex.id ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    background: activeExerciseId === ex.id ? '#eff6ff' : '#ffffff',
                    color: activeExerciseId === ex.id ? '#1d4ed8' : '#334155',
                    fontSize: '0.81rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {ex.name}
                </button>
              ))}
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <div style={{ fontSize: '0.84rem', color: '#334155', marginBottom: '0.6rem' }}>
                <strong>Goal:</strong> {activePreset.goal}
              </div>

              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                Simulated <code>input()</code> values (comma-separated):
              </label>
              <input
                type="text"
                value={sandboxInputs}
                onChange={(e) => setSandboxInputs(e.target.value)}
                style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'monospace', fontSize: '0.84rem', marginBottom: '0.75rem', background: '#ffffff' }}
              />

              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                Python Code Editor (Editable):
              </label>
              <textarea
                rows={9}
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
                  onClick={() => handleCopy('d8_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd8_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd8_sandbox' ? 'Copied' : 'Copy for VS Code'}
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
              <SectionHeading icon={Cpu} title="8. Hands-On Exercises (5 Beginner • 5 Intermediate • 3 Challenge)" subtitle="Filter by level and try solving each before checking hints or solutions." color="#059669" />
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
              {DAY8_EXERCISES.filter(e => exerciseFilter === 'All' || e.level === exerciseFilter).map((ex) => {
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
                    <div style={{ fontSize: '0.78rem', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.45rem 0.65rem', marginBottom: '0.55rem', fontFamily: 'monospace', color: '#059669' }}>
                      Expected: {ex.output}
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
            <button className="btn btn-outline" onClick={() => goSection('d8_strings')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Python Strings
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d8_practice_sandbox', 'd8_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Customer Data Manager <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL PROJECT — CUSTOMER DATA MANAGER */}
      {activeTab === 'd8_project' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Award} title={`7. ${CUSTOMER_MANAGER_PROJECT.title}`} subtitle={CUSTOMER_MANAGER_PROJECT.subtitle} color="#7c3aed" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '0.4rem' }}>Menu-Driven Application Requirements (9)</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {CUSTOMER_MANAGER_PROJECT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Session Flow" output={CUSTOMER_MANAGER_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Output" output={CUSTOMER_MANAGER_PROJECT.expectedOutput} />
            </div>

            <button
              type="button"
              onClick={() => setShowProjectCode(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {showProjectCode ? <EyeOff size={15} /> : <Eye size={15} />}
              {showProjectCode ? 'Hide Project Solution' : 'View Menu-Driven Project Solution'}
            </button>

            {showProjectCode && (
              <div style={{ marginTop: '0.85rem' }}>
                <CodeBlock title="customer_data_manager.py" code={CUSTOMER_MANAGER_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Walkthrough:</strong>
                  <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {CUSTOMER_MANAGER_PROJECT.walkthrough.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d8_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Sandbox &amp; Exercises
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d8_project', 'd8_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Day 8 Assignment &amp; Assessment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: DAY 8 ASSIGNMENT & ASSESSMENT */}
      {activeTab === 'd8_assignment' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={PenTool} title={`10. ${DAY8_ASSIGNMENT.title}`} subtitle="Apply nested dictionaries, string normalization, and menu loops." color="#d97706" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Requirements:</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {DAY8_ASSIGNMENT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input Flow" output={DAY8_ASSIGNMENT.sampleInput} />
              <OutputTerminal label="Expected Result" output={DAY8_ASSIGNMENT.expectedOutput} />
            </div>

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 8 Assignment
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to customer_data_manager.py & screenshots"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your Customer Management System Python code or short answers here..."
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
            <SectionHeading icon={HelpCircle} title="9. Knowledge Assessment: 5 Short-Answer & 3 Coding Questions" subtitle="Review key dictionary & string concepts before taking the quiz." color="#7c3aed" />
            <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1.15rem' }}>
              {DAY8_SHORT_ANSWERS.map((item, idx) => {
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
              {DAY8_CODING_QUESTIONS.map((cq) => {
                const open = Boolean(openCodingQ[cq.num]);
                return (
                  <div key={cq.num} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                    <strong style={{ color: '#1d4ed8', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Q{cq.num}. {cq.title}</strong>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155' }}>{cq.problem}</p>
                    <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.4rem 0.6rem', fontSize: '0.77rem', fontFamily: 'monospace', color: '#059669', marginBottom: '0.5rem' }}>
                      Expected: {cq.output}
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
            <button className="btn btn-outline" onClick={() => goSection('d8_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Customer Data Manager
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d8_assignment', 'd8_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 10-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 10-MCQ QUIZ & DAY 8 SUMMARY */}
      {activeTab === 'd8_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading icon={CheckCircle} title="9. Knowledge Assessment: 10-MCQ Quiz" subtitle="Answers remain hidden until submitted. Submit to view score, explanations, or retry." color="#2563eb" />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY8_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY8_MCQS.length}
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
                    Review Incorrect Only ({DAY8_MCQS.length - quizScore})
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
              {DAY8_MCQS.map((item, qIdx) => {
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
                            bg = '#dcfce7';
                            br = '#16a34a';
                            col = '#14532d';
                          } else if (isSel) {
                            bg = '#fee2e2';
                            br = '#dc2626';
                            col = '#991b1b';
                          }
                        } else if (isSel) {
                          bg = '#eff6ff';
                          br = '#2563eb';
                          col = '#1d4ed8';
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
                {answeredCount < DAY8_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY8_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY8_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY8_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY8_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY8_MCQS.length})
                </button>
              </div>
            )}
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Lightbulb} title="11. Day 8 Summary & Revision Questions" subtitle="Key concepts, important syntax, common mistakes, and revision prompts." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Concepts</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY8_SUMMARY.keyConcepts.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
                  <AlertTriangle size={16} /> Common Mistakes
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY8_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <CodeBlock title="Important Day 8 Dictionaries & Strings Syntax" code={DAY8_SUMMARY.importantSyntax} language="python" />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Questions:</strong>
              <ol style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY8_SUMMARY.revisionQuestions.map((rq) => <li key={rq}>{rq}</li>)}
              </ol>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d8_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Assessment
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d8_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d8_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d8_quiz_summary') ? 'Day 8 Completed' : 'Mark Day 8 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
