import React, { useState, useEffect } from 'react';
import {
  BookOpen, CheckCircle, Cpu, Layers, Code, List, Terminal, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target, Award,
  RotateCcw, Send, Play, Eye, EyeOff, Compass
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY7_SECTIONS,
  DAY7_METADATA,
  DAY7_OBJECTIVES,
  COLLECTIONS_INTRO,
  LIST_BASICS_EXAMPLES,
  LIST_METHODS_GUIDE,
  TUPLE_EXAMPLES,
  LIST_VS_TUPLE_ROWS,
  SET_EXAMPLES,
  COMPARISON_3_COLLECTIONS,
  STUDENT_DATA_ANALYSER_PROJECT
} from './day7Data';
import {
  DAY7_SANDBOX_EXERCISES,
  DAY7_EXERCISES,
  DAY7_MCQS,
  DAY7_SHORT_ANSWERS,
  DAY7_CODING_QUESTIONS,
  DAY7_ASSIGNMENT,
  DAY7_SUMMARY
} from './day7PracticeData';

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

// Lightweight tuple & set tagged objects for clean Day 7 simulator fidelity
class PyTuple {
  constructor(items) { this.items = items; }
}
class PySet {
  constructor(items = []) {
    this.items = [];
    items.forEach(x => { if (!this.items.includes(x)) this.items.push(x); });
  }
}

function splitTopLevelArgs(str) {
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
    } else if (ch === ',' && depth === 0) {
      parts.push(curr.trim());
      curr = '';
    } else {
      curr += ch;
    }
  }
  if (curr.trim()) parts.push(curr.trim());
  return parts;
}

function formatPyItemRepr(v) {
  if (typeof v === 'string') return `'${v}'`;
  return formatPyValue(v);
}

function formatPyType(val) {
  if (val === null) return "<class 'NoneType'>";
  if (typeof val === 'boolean') return "<class 'bool'>";
  if (val instanceof PyTuple) return "<class 'tuple'>";
  if (val instanceof PySet) return "<class 'set'>";
  if (Array.isArray(val)) return "<class 'list'>";
  if (typeof val === 'number') return Number.isInteger(val) ? "<class 'int'>" : "<class 'float'>";
  return "<class 'str'>";
}

function formatPyValue(val) {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (val instanceof PyTuple) {
    const inner = val.items.map(formatPyItemRepr).join(', ');
    return val.items.length === 1 ? `(${inner},)` : `(${inner})`;
  }
  if (val instanceof PySet) {
    if (val.items.length === 0) return 'set()';
    return `{${val.items.map(formatPyItemRepr).join(', ')}}`;
  }
  if (Array.isArray(val)) return `[${val.map(formatPyItemRepr).join(', ')}]`;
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

// Browser Python Day 7 Simulator: lists, indexing, slicing, methods, tuples, unpacking, sets & union/intersection/difference, loops & conditionals.
function runDay7PythonSimulator(source, simInputsRaw) {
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

  const toSeq = (val, lineNo) => {
    if (Array.isArray(val)) return val;
    if (val instanceof PyTuple) return val.items;
    if (val instanceof PySet) return val.items;
    if (typeof val === 'string') return val.split('');
    throw new Error(`TypeError on line ${lineNo}: object is not iterable`);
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

    // Set operators | &
    const setOpHit = findTopLevelToken(expr, ['|', '&'], false);
    if (setOpHit) {
      const l = evalExpr(expr.slice(0, setOpHit.idx), lineNo);
      const r = evalExpr(expr.slice(setOpHit.idx + 1), lineNo);
      if (!(l instanceof PySet) || !(r instanceof PySet)) throw new Error(`TypeError on line ${lineNo}: unsupported operand for ${setOpHit.op}`);
      if (setOpHit.op === '|') return new PySet([...l.items, ...r.items]);
      return new PySet(l.items.filter(x => r.items.includes(x)));
    }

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
      if (cmpHit.op === 'in') return typeof r === 'string' ? r.includes(String(l)) : toSeq(r, lineNo).includes(l);
      if (cmpHit.op === 'not in') return typeof r === 'string' ? !r.includes(String(l)) : !toSeq(r, lineNo).includes(l);
      return cmpHit.op === 'is' ? l === r : l !== r;
    }

    const addHit = findTopLevelToken(expr, ['+', '-'], true);
    if (addHit) {
      const l = evalExpr(expr.slice(0, addHit.idx), lineNo);
      const r = evalExpr(expr.slice(addHit.idx + 1), lineNo);
      if (addHit.op === '-') {
        if (l instanceof PySet && r instanceof PySet) return new PySet(l.items.filter(x => !r.items.includes(x)));
        return l - r;
      }
      if (Array.isArray(l) && Array.isArray(r)) return [...l, ...r];
      return l + r;
    }

    const mulHit = findTopLevelToken(expr, ['//', '*', '/', '%'], true);
    if (mulHit) {
      const l = evalExpr(expr.slice(0, mulHit.idx), lineNo);
      const r = evalExpr(expr.slice(mulHit.idx + mulHit.op.length), lineNo);
      if (mulHit.op === '*') return l * r;
      if (r === 0) throw new Error(`ZeroDivisionError on line ${lineNo}: division by zero`);
      if (mulHit.op === '/') return l / r;
      if (mulHit.op === '//') return Math.floor(l / r);
      return ((l % r) + r) % r;
    }

    // Tuple literal (...)
    if (expr.startsWith('(') && expr.endsWith(')')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return new PyTuple([]);
      const parts = splitTopLevelArgs(inner);
      if (parts.length > 1 || inner.endsWith(',')) {
        return new PyTuple(parts.filter(Boolean).map(x => evalExpr(x, lineNo)));
      }
      return evalExpr(inner, lineNo);
    }

    // List literal [...]
    if (expr.startsWith('[') && expr.endsWith(']')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevelArgs(inner).map(x => evalExpr(x, lineNo));
    }

    // Set literal {...}
    if (expr.startsWith('{') && expr.endsWith('}')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return {};
      return new PySet(splitTopLevelArgs(inner).map(x => evalExpr(x, lineNo)));
    }

    // Indexing or Slicing: target[idx] or target[start:stop]
    const subMatch = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)\[([^\]]+)\]$/);
    if (subMatch) {
      const target = env[subMatch[1]];
      if (target === undefined) throw new Error(`NameError on line ${lineNo}: name '${subMatch[1]}' is not defined`);
      if (target instanceof PySet) throw new Error(`TypeError on line ${lineNo}: 'set' object is not subscriptable`);
      const arr = target instanceof PyTuple ? target.items : target;
      const spec = subMatch[2].trim();
      if (spec.includes(':')) {
        const [sStr, eStr] = spec.split(':');
        const len = arr.length;
        let s = sStr.trim() ? evalExpr(sStr, lineNo) : 0;
        let e = eStr.trim() ? evalExpr(eStr, lineNo) : len;
        if (s < 0) s = Math.max(0, len + s);
        if (e < 0) e = Math.max(0, len + e);
        const sliced = arr.slice(s, e);
        return target instanceof PyTuple ? new PyTuple(sliced) : sliced;
      }
      let idx = evalExpr(spec, lineNo);
      if (idx < 0) idx = arr.length + idx;
      if (idx < 0 || idx >= arr.length) throw new Error(`IndexError on line ${lineNo}: index out of range`);
      return arr[idx];
    }

    // Strings & f-strings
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

    // Method calls obj.method(...)
    const methMatch = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
    if (methMatch) {
      const [, objName, method, argsRaw] = methMatch;
      const obj = env[objName];
      if (obj === undefined) throw new Error(`NameError on line ${lineNo}: name '${objName}' is not defined`);
      const args = argsRaw.trim() ? splitTopLevelArgs(argsRaw).map(a => evalExpr(a, lineNo)) : [];

      if (typeof obj === 'string') {
        if (method === 'split') return obj.trim().split(/\s+/);
      }
      if (obj instanceof PyTuple) {
        if (method === 'count') return obj.items.filter(x => x === args[0]).length;
        if (method === 'index') {
          const i = obj.items.indexOf(args[0]);
          if (i < 0) throw new Error(`ValueError on line ${lineNo}: tuple.index(x): x not in tuple`);
          return i;
        }
        throw new Error(`AttributeError on line ${lineNo}: 'tuple' object has no attribute '${method}'`);
      }
      if (obj instanceof PySet) {
        if (method === 'add') { if (!obj.items.includes(args[0])) obj.items.push(args[0]); return null; }
        if (method === 'remove') {
          const i = obj.items.indexOf(args[0]);
          if (i < 0) throw new Error(`KeyError on line ${lineNo}: ${args[0]}`);
          obj.items.splice(i, 1);
          return null;
        }
        if (method === 'discard') {
          const i = obj.items.indexOf(args[0]);
          if (i >= 0) obj.items.splice(i, 1);
          return null;
        }
        if (method === 'union') return new PySet([...obj.items, ...toSeq(args[0], lineNo)]);
        if (method === 'intersection') {
          const o = toSeq(args[0], lineNo);
          return new PySet(obj.items.filter(x => o.includes(x)));
        }
        if (method === 'difference') {
          const o = toSeq(args[0], lineNo);
          return new PySet(obj.items.filter(x => !o.includes(x)));
        }
      }
      if (Array.isArray(obj)) {
        if (method === 'append') { obj.push(args[0]); return null; }
        if (method === 'extend') { toSeq(args[0], lineNo).forEach(x => obj.push(x)); return null; }
        if (method === 'insert') { obj.splice(args[0], 0, args[1]); return null; }
        if (method === 'remove') {
          const i = obj.indexOf(args[0]);
          if (i < 0) throw new Error(`ValueError on line ${lineNo}: list.remove(x): x not in list`);
          obj.splice(i, 1);
          return null;
        }
        if (method === 'pop') {
          if (obj.length === 0) throw new Error(`IndexError on line ${lineNo}: pop from empty list`);
          if (args.length === 0) return obj.pop();
          const i = args[0] < 0 ? obj.length + args[0] : args[0];
          return obj.splice(i, 1)[0];
        }
        if (method === 'sort') {
          obj.sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))));
          return null;
        }
        if (method === 'reverse') { obj.reverse(); return null; }
        if (method === 'count') return obj.filter(x => x === args[0]).length;
        if (method === 'index') return obj.indexOf(args[0]);
      }
      throw new Error(`AttributeError on line ${lineNo}: unsupported method '${method}'`);
    }

    // Built-in functions
    const callMatch = expr.match(/^(print|input|type|int|float|str|bool|len|sum|min|max|round|list|tuple|set|range)\(([\s\S]*)\)$/);
    if (callMatch) {
      const fn = callMatch[1];
      const inner = callMatch[2].trim();
      const args = inner ? splitTopLevelArgs(inner).map(a => evalExpr(a, lineNo)) : [];
      if (fn === 'print') { outLines.push(args.map(formatPyValue).join(' ')); return null; }
      if (fn === 'input') {
        const promptText = args[0] ? String(args[0]) : '';
        const provided = inputsQueue[inputIdx] !== undefined ? inputsQueue[inputIdx] : '0';
        inputIdx++;
        if (promptText) outLines.push(`${promptText}${provided}`);
        return String(provided);
      }
      if (fn === 'type') return formatPyType(args[0]);
      if (fn === 'str') return formatPyValue(args[0]);
      if (fn === 'bool') return Boolean(args[0]);
      if (fn === 'int') return parseInt(String(args[0]), 10);
      if (fn === 'float') return parseFloat(String(args[0]));
      if (fn === 'len') return args[0] instanceof PyTuple || args[0] instanceof PySet ? args[0].items.length : args[0].length;
      if (fn === 'sum') return toSeq(args[0], lineNo).reduce((a, b) => a + b, 0);
      if (fn === 'min') return Math.min(...(args.length > 1 ? args : toSeq(args[0], lineNo)));
      if (fn === 'max') return Math.max(...(args.length > 1 ? args : toSeq(args[0], lineNo)));
      if (fn === 'round') { const f = 10 ** (args[1] ?? 0); return Math.round(args[0] * f) / f; }
      if (fn === 'list') return args.length ? [...toSeq(args[0], lineNo)] : [];
      if (fn === 'tuple') return new PyTuple(args.length ? [...toSeq(args[0], lineNo)] : []);
      if (fn === 'set') return new PySet(args.length ? toSeq(args[0], lineNo) : []);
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

  const parsedLines = [];
  const rawLines = source.split('\n');
  for (let i = 0; i < rawLines.length; i++) {
    const clean = stripComment(rawLines[i]);
    const trimmed = clean.trim();
    if (!trimmed) continue;
    parsedLines.push({ lineNo: i + 1, indent: clean.search(/\S/), text: trimmed });
  }

  const execBlock = (startIdx, expectedIndent) => {
    let idx = startIdx;
    while (idx < parsedLines.length) {
      const curr = parsedLines[idx];
      if (curr.indent < expectedIndent) return idx;
      if (curr.indent > expectedIndent) throw new Error(`IndentationError on line ${curr.lineNo}: unexpected indent`);
      if (++totalSteps > MAX_STEPS) throw new Error(`ExecutionLimit: exceeded ${MAX_STEPS} steps`);
      const stmt = curr.text;

      if (stmt.startsWith('for ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const m = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([\s\S]+)$/);
        const items = toSeq(evalExpr(m[2], curr.lineNo), curr.lineNo);
        const bodyStart = idx + 1;
        const bIndent = parsedLines[bodyStart].indent;
        let scan = bodyStart;
        while (scan < parsedLines.length && parsedLines[scan].indent >= bIndent) scan++;
        for (const item of items) {
          env[m[1]] = item;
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

      const compMatch = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=)\s*([\s\S]+)$/);
      if (compMatch) {
        const [, v, op, rhs] = compMatch;
        const rv = evalExpr(rhs, curr.lineNo);
        env[v] = op === '+=' ? env[v] + rv : op === '-=' ? env[v] - rv : env[v] * rv;
        idx++;
        continue;
      }

      // Indexed assignment: marks[3] = 88
      const idxAssign = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\[([^\]]+)\]\s*=\s*([\s\S]+)$/);
      if (idxAssign) {
        const [, arrName, idxExpr, rhs] = idxAssign;
        const target = env[arrName];
        if (target instanceof PyTuple) throw new Error(`TypeError on line ${curr.lineNo}: 'tuple' object does not support item assignment`);
        const iVal = evalExpr(idxExpr, curr.lineNo);
        target[iVal < 0 ? target.length + iVal : iVal] = evalExpr(rhs, curr.lineNo);
        idx++;
        continue;
      }

      // Standard or tuple unpacking assignment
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
        const lhs = stmt.slice(0, eqIdx).trim();
        const rhs = stmt.slice(eqIdx + 1).trim();
        const lhsNames = splitTopLevelArgs(lhs);
        const val = evalExpr(rhs, curr.lineNo);
        if (lhsNames.length > 1) {
          const seq = toSeq(val, curr.lineNo);
          if (seq.length !== lhsNames.length) throw new Error(`ValueError on line ${curr.lineNo}: cannot unpack ${seq.length} into ${lhsNames.length}`);
          lhsNames.forEach((n, k) => { env[n] = seq[k]; });
        } else {
          env[lhs] = val;
        }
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
    return { ok: false, output: `Traceback (Day 7 Collections Sandbox):\n${err.message}` };
  }
}

export default function CertGenAIAgenticDay7({
  activeTab: rawTab = 'd7_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY7_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd7_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day7_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sandbox & Exercise states
  const [activeExerciseId, setActiveExerciseId] = useState(DAY7_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY7_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY7_SANDBOX_EXERCISES[0].defaultInput);
  const [sandboxResult, setSandboxResult] = useState(null);
  const [showExpectedBox, setShowExpectedBox] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [exerciseFilter, setExerciseFilter] = useState('All');
  const [openExerciseHints, setOpenExerciseHints] = useState({});
  const [openExerciseSols, setOpenExerciseSols] = useState({});
  const [showAnalyserCode, setShowAnalyserCode] = useState(false);
  const [showAssignmentCode, setShowAssignmentCode] = useState(false);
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
    const key = `genai_agentic_ai:genai_agentic_m7:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m7:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m7:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try {
          localStorage.setItem('lms_cert_genai_day7_progress', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m7', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  useEffect(() => {
    // Keep scroll crisp when navigating sections
  }, [activeTab]);

  const completedCount = DAY7_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day7Percent = Math.round((completedCount / DAY7_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const activePreset = DAY7_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY7_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => setSandboxResult(runDay7PythonSimulator(sandboxCode, sandboxInputs));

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
            moduleId: 'genai_agentic_m7',
            tabId: 'd7_assignment',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 7 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day7_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch {
      // ignore
    }

    markSectionDone('d7_assignment', true);
    setAssignmentStatus('success:Day 7 Assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY7_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY7_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day7_quiz', JSON.stringify({
        score: quizScore,
        total: DAY7_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch {
      // ignore
    }
    markSectionDone('d7_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 7 Completion Bar */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY7_METADATA.module} • Day {DAY7_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 7 Completion: {completedCount} / {DAY7_SECTIONS.length} Sections ({day7Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY7_METADATA.duration} ({DAY7_METADATA.theoryHours} Theory + {DAY7_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day7Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION & OBJECTIVES */}
      {activeTab === 'd7_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Beginner Friendly • {DAY7_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY7_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY7_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY7_METADATA.course} • Day {DAY7_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 7: {DAY7_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              Instead of holding one value at a time in separate variables, today you learn Python’s three essential collections—Lists, Tuples, and Sets—so your programs can manage whole student batches, clean duplicate records, and prepare data for AI workflows.
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1.2rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 6 → Day 7 Link:</strong> Day 6 = Reusable Functions • Day 7 = Storing &amp; Analyzing Groups of Data with Lists, Tuples &amp; Sets.
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Target}
              title="Day 7 Learning Objectives"
              subtitle="By the end of Day 7, you will be able to:"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
              {DAY7_OBJECTIVES.map((obj, idx) => (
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
            <SectionHeading icon={Compass} title="Day 7 Learning Sections (7 Steps)" subtitle="Jump to any section below or proceed step by step." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY7_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Explain the difference between Python List, Tuple, and Set using a student batch example.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d7_intro', 'd7_lists')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Python Lists <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: INTRODUCTION TO COLLECTIONS & PYTHON LISTS */}
      {activeTab === 'd7_lists' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={BookOpen}
              title="1. Introduction to Python Collections"
              subtitle="Why programmers store multiple values inside one structured variable."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem' }}>
              {COLLECTIONS_INTRO.map((c) => (
                <div key={c.name} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: '3px solid #2563eb', borderRadius: '12px', padding: '1rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.94rem', display: 'block', marginBottom: '4px' }}>{c.name}</strong>
                  <span style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>{c.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading
              icon={List}
              title="2. Python Lists — Creation, Indexing, Slicing & Updating"
              subtitle="Lists use [ ] square brackets and preserve order cleanly."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              {LIST_BASICS_EXAMPLES.map((ex) => (
                <div key={ex.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{ex.title}</strong>
                  <CodeBlock title="Python List" code={ex.code} language="python" />
                  <OutputTerminal output={ex.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {ex.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <strong style={{ color: '#0f172a', fontSize: '0.96rem', display: 'block', marginBottom: '0.6rem' }}>
              Essential List Methods: append(), extend(), insert(), remove(), pop(), sort(), reverse(), len()
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.85rem' }}>
              {LIST_METHODS_GUIDE.map((m) => (
                <div key={m.method} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#6d28d9', fontFamily: 'monospace', fontSize: '0.93rem' }}>{m.method}</strong>
                  <p style={{ margin: '0.2rem 0 0.45rem 0', fontSize: '0.82rem', color: '#334155' }}>{m.purpose}</p>
                  <CodeBlock title="Method Demo" code={m.code} language="python" />
                  <OutputTerminal output={m.output} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d7_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d7_lists', 'd7_tuples_sets')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Tuples &amp; Sets <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: TUPLES, SETS & COMPARISON */}
      {activeTab === 'd7_tuples_sets' && (
        <div>
          {/* 3. Python Tuples */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Layers}
              title="3. Python Tuples (Immutable Sequences)"
              subtitle="Use round brackets ( ) when data must stay protected from accidental edits."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              {TUPLE_EXAMPLES.map((t) => (
                <div key={t.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{t.title}</strong>
                  <CodeBlock title="Tuple Example" code={t.code} language="python" />
                  <OutputTerminal output={t.output} />
                  <div style={{ marginTop: '0.5rem', background: '#fffbeb', borderRadius: '7px', padding: '0.45rem 0.65rem', fontSize: '0.79rem', color: '#78350f' }}>
                    <strong>Note:</strong> {t.notes}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', border: '1px solid #cbd5e1' }}>
                <thead>
                  <tr style={{ background: '#1e3a8a', color: '#ffffff', textAlign: 'left' }}>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Feature</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Python List [ ]</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Python Tuple ( )</th>
                  </tr>
                </thead>
                <tbody>
                  {LIST_VS_TUPLE_ROWS.map(([k, l, tp], idx) => (
                    <tr key={k} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '0.55rem 0.75rem', fontWeight: 800 }}>{k}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{l}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{tp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Python Sets */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Code}
              title="4. Python Sets (Unique Values & Set Operations)"
              subtitle="Automatically remove duplicates and run Union, Intersection, and Difference cleanly."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {SET_EXAMPLES.map((s) => (
                <div key={s.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{s.title}</strong>
                  <CodeBlock title="Python Set" code={s.code} language="python" />
                  <OutputTerminal output={s.output} />
                  <div style={{ marginTop: '0.5rem', background: '#eff6ff', borderRadius: '7px', padding: '0.45rem 0.65rem', fontSize: '0.79rem', color: '#1e3a8a' }}>
                    <strong>Tip:</strong> {s.notes}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Lists vs Tuples vs Sets */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Layers}
              title="5. Lists vs Tuples vs Sets — Complete Comparison"
              subtitle="Pick the exact Python collection that fits your data behavior."
              color="#7c3aed"
            />
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', border: '1px solid #cbd5e1' }}>
                <thead>
                  <tr style={{ background: '#0f172a', color: '#ffffff', textAlign: 'left' }}>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Property</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>List [ ]</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Tuple ( )</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Set {`{ }`}</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_3_COLLECTIONS.map(([prop, l, t, s], idx) => (
                    <tr key={prop} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '0.55rem 0.75rem', fontWeight: 800 }}>{prop}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{l}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{t}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d7_lists')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Python Lists
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d7_tuples_sets', 'd7_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Interactive Practice &amp; 13 Exercises <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: INTERACTIVE SANDBOX & 13 HANDS-ON EXERCISES */}
      {activeTab === 'd7_practice_sandbox' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Terminal}
              title="Interactive Python Collections Sandbox"
              subtitle="Test list methods, slicing, tuple unpacking, set union/intersection/difference, and the Student Data Analyser live."
              color="#2563eb"
            />
            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>VS Code Workflow:</strong> Save your code into <code>collections_lab.py</code>, press <strong>Ctrl+S</strong>, and execute <code>python collections_lab.py</code> in Terminal (<strong>Ctrl+`</strong>).
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1rem 0' }}>
              {DAY7_SANDBOX_EXERCISES.map((ex) => (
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
                Simulated <code>input()</code> values (comma-separated, if your code uses <code>input()</code>):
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
                  onClick={() => handleCopy('d7_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd7_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd7_sandbox' ? 'Copied' : 'Copy for VS Code'}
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

          {/* 7. Hands-On Exercises (5 Beginner + 5 Intermediate + 3 Challenge) */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={Cpu}
                title="7. Hands-On Exercises (5 Beginner • 5 Intermediate • 3 Challenge)"
                subtitle="Filter by difficulty and solve each exercise before revealing the solution."
                color="#059669"
              />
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
              {DAY7_EXERCISES.filter(e => exerciseFilter === 'All' || e.level === exerciseFilter).map((ex) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d7_tuples_sets')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Tuples &amp; Sets
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d7_practice_sandbox', 'd7_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Practical Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL PROJECT — STUDENT DATA ANALYSER */}
      {activeTab === 'd7_project' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Award}
              title={`6. ${STUDENT_DATA_ANALYSER_PROJECT.title}`}
              subtitle={STUDENT_DATA_ANALYSER_PROJECT.subtitle}
              color="#7c3aed"
            />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '0.4rem' }}>Project Requirements (8 Steps)</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {STUDENT_DATA_ANALYSER_PROJECT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input Data" output={STUDENT_DATA_ANALYSER_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Analyser Output" output={STUDENT_DATA_ANALYSER_PROJECT.expectedOutput} />
            </div>

            <button
              type="button"
              onClick={() => setShowAnalyserCode(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {showAnalyserCode ? <EyeOff size={15} /> : <Eye size={15} />}
              {showAnalyserCode ? 'Hide Project Solution' : 'View Reference Project Solution'}
            </button>

            {showAnalyserCode && (
              <div style={{ marginTop: '0.85rem' }}>
                <CodeBlock title="student_data_analyser.py" code={STUDENT_DATA_ANALYSER_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Step-by-Step Walkthrough:</strong>
                  <ol style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {STUDENT_DATA_ANALYSER_PROJECT.walkthrough.map((w) => <li key={w}>{w}</li>)}
                  </ol>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d7_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Sandbox &amp; Exercises
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d7_project', 'd7_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Day 7 Assignment &amp; Assessment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: DAY 7 ASSIGNMENT & SHORT/CODING ASSESSMENT */}
      {activeTab === 'd7_assignment' && (
        <div>
          {/* Day 7 Assignment */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={PenTool}
              title={`9. ${DAY7_ASSIGNMENT.title}`}
              subtitle="Combine Lists, Tuples, and Sets to manage student scores and unique enrollments."
              color="#d97706"
            />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Requirements:</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {DAY7_ASSIGNMENT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input" output={DAY7_ASSIGNMENT.sampleInput} />
              <OutputTerminal label="Expected Output" output={DAY7_ASSIGNMENT.expectedOutput} />
            </div>

            <button
              type="button"
              onClick={() => setShowAssignmentCode(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '1rem' }}
            >
              {showAssignmentCode ? <EyeOff size={15} /> : <Eye size={15} />}
              {showAssignmentCode ? 'Hide Reference Solution' : 'View Assignment Reference Solution'}
            </button>

            {showAssignmentCode && <CodeBlock title="marks_management.py (Reference)" code={DAY7_ASSIGNMENT.referenceCode} language="python" />}

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 7 Assignment
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to your .py file & screenshot"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your Python code or short answers here..."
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

          {/* 8. Short-Answer Questions (5) + Coding Questions (3) */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={HelpCircle}
              title="8. Knowledge Assessment: 5 Short-Answer & 3 Coding Questions"
              subtitle="Test your understanding of Lists, Tuples, and Sets before the 10-MCQ Quiz."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1.15rem' }}>
              {DAY7_SHORT_ANSWERS.map((item, idx) => {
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
              {DAY7_CODING_QUESTIONS.map((cq) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d7_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Practical Project
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d7_assignment', 'd7_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 10-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 10-MCQ QUIZ & DAY 7 SUMMARY */}
      {activeTab === 'd7_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={CheckCircle}
                title="8. Knowledge Assessment: 10-MCQ Quiz"
                subtitle="Answers remain hidden until submitted. Submit to view score, explanations, or retry."
                color="#2563eb"
              />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY7_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY7_MCQS.length}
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
                    Review Incorrect Only ({DAY7_MCQS.length - quizScore})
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
              {DAY7_MCQS.map((item, qIdx) => {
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
                          {picked === item.ans ? 'Correct' : `Incorrect (Correct Option: ${String.fromCharCode(65 + item.ans)})`} —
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
                {answeredCount < DAY7_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY7_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY7_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY7_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY7_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY7_MCQS.length})
                </button>
              </div>
            )}
          </div>

          {/* 10. Day 7 Summary */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Lightbulb}
              title="10. Day 7 Summary & Revision Questions"
              subtitle="Key concepts, important syntax, common collection bugs, and self-check revision prompts."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Concepts</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY7_SUMMARY.keyConcepts.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
                  <AlertTriangle size={16} /> Common Mistakes
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY7_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <CodeBlock title="Important Day 7 Collections Syntax" code={DAY7_SUMMARY.importantSyntax} language="python" />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Questions:</strong>
              <ol style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY7_SUMMARY.revisionQuestions.map((rq) => <li key={rq}>{rq}</li>)}
              </ol>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d7_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Assessment
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d7_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d7_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d7_quiz_summary') ? 'Day 7 Completed' : 'Mark Day 7 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
