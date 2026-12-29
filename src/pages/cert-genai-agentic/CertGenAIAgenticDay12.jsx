import React, { useState } from 'react';
import {
  CheckCircle, Cpu, Layers, Code, Brain, Sparkles, Sliders, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target,
  RotateCcw, Send, Play, Eye, EyeOff, Compass, Shield
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY12_SECTIONS,
  DAY12_METADATA,
  DAY12_OBJECTIVES,
  AI_HIERARCHY_CARDS,
  AI_COMPARISON_TABLE,
  GENAI_MODALITIES,
  TRADITIONAL_VS_GENAI,
  LLM_ARCHITECTURE_DATA,
  POPULAR_MODELS_TABLE,
  TOKEN_EMBEDDING_DIAGRAMS,
  TOKENS_CONTEXT_PARAMS,
  HALLUCINATION_GUIDE,
  GENAI_APP_WORKFLOW,
  CONTENT_GENERATOR_PROJECT
} from './day12Data';
import {
  DAY12_SANDBOX_EXERCISES,
  DAY12_EXERCISES,
  DAY12_MCQS,
  DAY12_SHORT_ANSWERS,
  DAY12_CODING_QUESTIONS,
  DAY12_SCENARIO_QUESTION,
  DAY12_ASSIGNMENT,
  DAY12_SUMMARY
} from './day12PracticeData';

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

function FlowDiagram({ title, steps, accent = '#2563eb' }) {
  return (
    <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: accent, textTransform: 'uppercase', marginBottom: '0.65rem' }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
        {steps.map((st, idx) => (
          <React.Fragment key={`${st}-${idx}`}>
            <div style={{
              flex: '1 1 130px',
              background: idx === 0 || idx === steps.length - 1 ? '#eff6ff' : '#ffffff',
              border: `1.5px solid ${idx === 0 || idx === steps.length - 1 ? accent : '#cbd5e1'}`,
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

class BreakSignal {}
class ContinueSignal {}
class ReturnSignal {
  constructor(val) { this.value = val; }
}
class PyDict {
  constructor(entries = []) {
    this.map = {};
    entries.forEach(([k, v]) => { this.map[String(k)] = v; });
  }
}
class PyClass {
  constructor(name, classVars = {}, methods = {}) {
    this.isPyClass = true;
    this.name = name;
    this.classVars = classVars;
    this.methods = methods;
  }
}
class PyInstance {
  constructor(pyClass) {
    this.isPyInstance = true;
    this.pyClass = pyClass;
    this.attrs = {};
  }
}

function splitTopLevelArgs(str, sep = ',') {
  const parts = [];
  let curr = '';
  let depth = 0;
  let quote = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) { curr += ch; if (ch === quote && str[i - 1] !== '\\') quote = null; }
    else if (ch === '"' || ch === "'") { quote = ch; curr += ch; }
    else if (ch === '(' || ch === '[' || ch === '{') { depth++; curr += ch; }
    else if (ch === ')' || ch === ']' || ch === '}') { depth--; curr += ch; }
    else if (ch === sep && depth === 0) { parts.push(curr.trim()); curr = ''; }
    else curr += ch;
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

// Browser Python Day 12 Sandbox: supports functions, classes, dicts, lists, round/max/min/len,
// string splitting, and LLM simulation calculations.
function runDay12PythonSimulator(source, simInputsRaw) {
  const inputsQueue = simInputsRaw ? simInputsRaw.split(',').map(s => s.trim()) : [];
  let inputIdx = 0;
  const globalVars = {};
  const outLines = [];
  let totalSteps = 0;
  const MAX_STEPS = 2500;

  const tickStep = (lineNo) => {
    totalSteps++;
    if (totalSteps > MAX_STEPS) throw new Error(`ExecutionLimit (line ${lineNo}): Stopped after ${MAX_STEPS} steps.`);
  };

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

  const getVar = (name, scopes, lineNo) => {
    for (let s = scopes.length - 1; s >= 0; s--) {
      if (name in scopes[s].vars) return scopes[s].vars[name];
    }
    throw new Error(`NameError on line ${lineNo}: name '${name}' is not defined`);
  };

  const setVar = (name, val, scopes) => { scopes[scopes.length - 1].vars[name] = val; };

  function parseParamList(raw) {
    if (!raw.trim()) return [];
    return splitTopLevelArgs(raw).map(p => {
      const eqIdx = p.indexOf('=');
      if (eqIdx > 0) return { name: p.slice(0, eqIdx).trim(), hasDefault: true, defaultExpr: p.slice(eqIdx + 1).trim() };
      return { name: p.trim(), hasDefault: false };
    });
  }

  const invokeCallable = (callable, rawArgList, scopes, lineNo, boundPrefix = []) => {
    const posVals = [...boundPrefix, ...rawArgList.map(a => evalExpr(a, scopes, lineNo))];
    const fnScope = { vars: {} };
    for (let i = 0; i < callable.params.length; i++) {
      const p = callable.params[i];
      if (i < posVals.length) fnScope.vars[p.name] = posVals[i];
      else if (p.hasDefault) fnScope.vars[p.name] = evalExpr(p.defaultExpr, scopes, lineNo);
      else throw new Error(`TypeError on line ${lineNo}: ${callable.name}() missing argument '${p.name}'`);
    }
    try {
      execBlock(callable.bodyLines, 0, callable.bodyIndent, [...scopes, fnScope]);
      return null;
    } catch (sig) {
      if (sig instanceof ReturnSignal) return sig.value;
      throw sig;
    }
  };

  const evalExpr = (rawExpr, scopes, lineNo) => {
    const expr = rawExpr.trim();
    if (!expr) throw new Error(`SyntaxError on line ${lineNo}: invalid syntax`);

    const orHit = findTopLevelToken(expr, ['or'], false);
    if (orHit) { const l = evalExpr(expr.slice(0, orHit.idx), scopes, lineNo); return l ? l : evalExpr(expr.slice(orHit.idx + 2), scopes, lineNo); }

    const andHit = findTopLevelToken(expr, ['and'], false);
    if (andHit) { const l = evalExpr(expr.slice(0, andHit.idx), scopes, lineNo); return !l ? l : evalExpr(expr.slice(andHit.idx + 3), scopes, lineNo); }

    const cmpHit = findTopLevelToken(expr, ['not in', '==', '!=', '>=', '<=', '>', '<', 'in'], false);
    if (cmpHit) {
      const l = evalExpr(expr.slice(0, cmpHit.idx), scopes, lineNo);
      const r = evalExpr(expr.slice(cmpHit.idx + cmpHit.op.length), scopes, lineNo);
      if (cmpHit.op === '==') return l === r;
      if (cmpHit.op === '!=') return l !== r;
      if (cmpHit.op === '>') return l > r;
      if (cmpHit.op === '<') return l < r;
      if (cmpHit.op === '>=') return l >= r;
      if (cmpHit.op === '<=') return l <= r;
      if (cmpHit.op === 'in') return r instanceof PyDict ? String(l) in r.map : typeof r === 'string' ? r.includes(String(l)) : r.includes(l);
      return true;
    }

    const addHit = findTopLevelToken(expr, ['+', '-'], true);
    if (addHit) {
      const l = evalExpr(expr.slice(0, addHit.idx), scopes, lineNo);
      const r = evalExpr(expr.slice(addHit.idx + 1), scopes, lineNo);
      return addHit.op === '+' ? l + r : l - r;
    }

    const mulHit = findTopLevelToken(expr, ['//', '*', '/', '%'], true);
    if (mulHit) {
      const l = evalExpr(expr.slice(0, mulHit.idx), scopes, lineNo);
      const r = evalExpr(expr.slice(mulHit.idx + mulHit.op.length), scopes, lineNo);
      if (mulHit.op === '*') return typeof l === 'string' ? l.repeat(r) : l * r;
      if (mulHit.op === '/') return l / r;
      if (mulHit.op === '//') return Math.floor(l / r);
      return l % r;
    }

    if (isWrappedEntirely(expr, '(', ')')) return evalExpr(expr.slice(1, -1), scopes, lineNo);
    if (isWrappedEntirely(expr, '[', ']')) {
      const inner = expr.slice(1, -1).trim();
      return inner ? splitTopLevelArgs(inner).map(it => evalExpr(it, scopes, lineNo)) : [];
    }
    if (isWrappedEntirely(expr, '{', '}')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return new PyDict([]);
      return new PyDict(splitTopLevelArgs(inner).map(pair => {
        const c = pair.indexOf(':');
        return [evalExpr(pair.slice(0, c), scopes, lineNo), evalExpr(pair.slice(c + 1), scopes, lineNo)];
      }));
    }

    if ((expr.startsWith('"') && expr.endsWith('"') && expr.length >= 2) || (expr.startsWith("'") && expr.endsWith("'") && expr.length >= 2)) {
      return expr.slice(1, -1);
    }
    if (((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) && expr.length >= 3) {
      return expr.slice(2, -1).replace(/\{([^}]+)\}/g, (_, sub) => formatPyValue(evalExpr(sub, scopes, lineNo)));
    }

    if (expr === 'True') return true;
    if (expr === 'False') return false;
    if (expr === 'None') return null;
    if (/^-?\d+$/.test(expr)) return parseInt(expr, 10);
    if (/^-?\d+\.\d+$/.test(expr)) return parseFloat(expr);

    const subHit = findTopBracketSubscript(expr);
    if (subHit) {
      const container = evalExpr(subHit.target, scopes, lineNo);
      const key = evalExpr(subHit.sliceStr, scopes, lineNo);
      return container instanceof PyDict ? container.map[String(key)] : container[key];
    }

    const callHit = findTopParenCall(expr);
    if (callHit) {
      const { target, argsStr } = callHit;
      const dotIdx = target.lastIndexOf('.');
      if (dotIdx > 0) {
        const obj = evalExpr(target.slice(0, dotIdx), scopes, lineNo);
        const mName = target.slice(dotIdx + 1).trim();
        const rawArgs = argsStr.trim() ? splitTopLevelArgs(argsStr) : [];
        if (obj instanceof PyInstance && mName in obj.pyClass.methods) {
          return invokeCallable(obj.pyClass.methods[mName], rawArgs, scopes, lineNo, [obj]);
        }
        if (typeof obj === 'string') {
          if (mName === 'strip') return obj.trim();
          if (mName === 'split') return obj.trim() ? obj.trim().split(/\s+/) : [];
        }
      }

      const rawArgs = argsStr.trim() ? splitTopLevelArgs(argsStr) : [];
      if (target === 'print') { outLines.push(rawArgs.map(a => formatPyValue(evalExpr(a, scopes, lineNo))).join(' ')); return null; }
      if (target === 'input') {
        const prompt = rawArgs[0] ? String(evalExpr(rawArgs[0], scopes, lineNo)) : '';
        const provided = inputsQueue[inputIdx] !== undefined ? inputsQueue[inputIdx] : 'What is AI?';
        inputIdx++;
        if (prompt) outLines.push(`${prompt}${provided}`);
        return String(provided);
      }

      const args = rawArgs.map(a => evalExpr(a, scopes, lineNo));
      if (target === 'len') return args[0] instanceof PyDict ? Object.keys(args[0].map).length : args[0].length;
      if (target === 'round') { const f = 10 ** (args[1] ?? 0); return Math.round(args[0] * f) / f; }
      if (target === 'max') return Math.max(...args);
      if (target === 'min') return Math.min(...args);

      const fnOrCls = getVar(target, scopes, lineNo);
      if (fnOrCls instanceof PyClass) {
        const inst = new PyInstance(fnOrCls);
        if ('__init__' in fnOrCls.methods) invokeCallable(fnOrCls.methods.__init__, rawArgs, scopes, lineNo, [inst]);
        return inst;
      }
      return invokeCallable(fnOrCls, rawArgs, scopes, lineNo);
    }

    const dotIdx = expr.lastIndexOf('.');
    if (dotIdx > 0) {
      const obj = evalExpr(expr.slice(0, dotIdx), scopes, lineNo);
      const attr = expr.slice(dotIdx + 1).trim();
      if (obj instanceof PyInstance) return obj.attrs[attr];
    }

    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) return getVar(expr, scopes, lineNo);

    throw new Error(`SyntaxError on line ${lineNo}: could not parse '${expr}'`);
  };

  const parsedLines = mergeMultiline(source);

  const findSpan = (start, parentIndent) => {
    if (start >= parsedLines.length || parsedLines[start].indent <= parentIndent) {
      throw new Error('IndentationError: expected an indented block');
    }
    const bIndent = parsedLines[start].indent;
    let s = start;
    while (s < parsedLines.length && parsedLines[s].indent >= bIndent) s++;
    return { bIndent, endIdx: s };
  };

  const execBlock = (linesArr, startIdx, expectedIndent, scopes) => {
    let idx = startIdx;
    while (idx < linesArr.length) {
      const curr = linesArr[idx];
      if (curr.indent < expectedIndent) return idx;
      tickStep(curr.lineNo);
      const stmt = curr.text;

      if (stmt === 'pass') { idx++; continue; }
      if (stmt === 'break') throw new BreakSignal();
      if (stmt === 'continue') throw new ContinueSignal();
      if (stmt === 'return' || stmt.startsWith('return ')) {
        const rest = stmt.slice(6).trim();
        throw new ReturnSignal(rest ? evalExpr(rest, scopes, curr.lineNo) : null);
      }

      if (stmt.startsWith('class ')) {
        const clsName = stmt.slice(6, -1).trim();
        const { endIdx } = findSpan(idx + 1, expectedIndent);
        const pyCls = new PyClass(clsName, {}, {});
        let scan = idx + 1;
        while (scan < endIdx) {
          if (linesArr[scan].text.startsWith('def ')) {
            const m = linesArr[scan].text.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
            const { bIndent, endIdx: mEnd } = findSpan(scan + 1, linesArr[scan].indent);
            pyCls.methods[m[1]] = { name: m[1], params: parseParamList(m[2]), bodyLines: linesArr.slice(scan + 1, mEnd), bodyIndent: bIndent };
            scan = mEnd;
          } else {
            scan++;
          }
        }
        setVar(clsName, pyCls, scopes);
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('def ')) {
        const m = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
        const { bIndent, endIdx } = findSpan(idx + 1, expectedIndent);
        setVar(m[1], { name: m[1], params: parseParamList(m[2]), bodyLines: linesArr.slice(idx + 1, endIdx), bodyIndent: bIndent }, scopes);
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('for ')) {
        const m = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([\s\S]+)$/);
        const seq = evalExpr(m[2], scopes, curr.lineNo);
        const { bIndent, endIdx } = findSpan(idx + 1, expectedIndent);
        for (const item of seq) {
          setVar(m[1], item, scopes);
          try { execBlock(linesArr, idx + 1, bIndent, scopes); }
          catch (sig) { if (sig instanceof BreakSignal) break; if (sig instanceof ContinueSignal) continue; throw sig; }
        }
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('if ') || stmt === 'if:') {
        const chainStart = idx;
        let handled = false;
        while (idx < linesArr.length && linesArr[idx].indent === expectedIndent) {
          const b = linesArr[idx];
          const bText = b.text;
          const isIf = idx === chainStart;
          const isElif = bText.startsWith('elif ');
          const isElse = bText.startsWith('else');
          if (idx > chainStart && !isElif && !isElse) break;
          const take = !handled && (isElse ? true : Boolean(evalExpr(isIf ? bText.slice(3, -1) : bText.slice(5, -1), scopes, b.lineNo)));
          const { bIndent, endIdx } = findSpan(idx + 1, expectedIndent);
          if (take) { handled = true; execBlock(linesArr, idx + 1, bIndent, scopes); }
          idx = endIdx;
          if (isElse) break;
        }
        continue;
      }

      const dotAug = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)\s*\+=\s*([\s\S]+)$/);
      if (dotAug) {
        const obj = getVar(dotAug[1], scopes, curr.lineNo);
        obj.attrs[dotAug[2]] = (obj.attrs[dotAug[2]] ?? 0) + evalExpr(dotAug[3], scopes, curr.lineNo);
        idx++;
        continue;
      }

      const dotAssign = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/);
      if (dotAssign) {
        const obj = getVar(dotAssign[1], scopes, curr.lineNo);
        obj.attrs[dotAssign[2]] = evalExpr(dotAssign[3], scopes, curr.lineNo);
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
        setVar(stmt.slice(0, eqIdx).trim(), evalExpr(stmt.slice(eqIdx + 1), scopes, curr.lineNo), scopes);
        idx++;
        continue;
      }

      evalExpr(stmt, scopes, curr.lineNo);
      idx++;
    }
    return idx;
  };

  try {
    execBlock(parsedLines, 0, 0, [{ vars: globalVars }]);
    return { ok: true, output: outLines.length > 0 ? outLines.join('\n') : '(Program ran successfully with no output)' };
  } catch (err) {
    return { ok: false, output: `Traceback (Day 12 LLM Sandbox):\n${err.message}` };
  }
}

export default function CertGenAIAgenticDay12({
  activeTab: rawTab = 'd12_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY12_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd12_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day12_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Token Estimator & Sandbox states
  const [tokenSampleText, setTokenSampleText] = useState('Explain Large Language Models, tokens, and RAG to a college beginner in simple English.');
  const [activeExerciseId, setActiveExerciseId] = useState(DAY12_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY12_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY12_SANDBOX_EXERCISES[0].defaultInput);
  const [sandboxResult, setSandboxResult] = useState(null);
  const [showExpectedBox, setShowExpectedBox] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [exerciseFilter, setExerciseFilter] = useState('All');
  const [openExerciseHints, setOpenExerciseHints] = useState({});
  const [openExerciseSols, setOpenExerciseSols] = useState({});
  const [showProjectCode, setShowProjectCode] = useState(false);
  const [showScenarioAnswer, setShowScenarioAnswer] = useState(false);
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
    const key = `genai_agentic_ai:genai_agentic_m12:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m12:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m12:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try { localStorage.setItem('lms_cert_genai_day12_progress', JSON.stringify(next)); } catch { /* ignore */ }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m12', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY12_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day12Percent = Math.round((completedCount / DAY12_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch { /* ignore */ }
  };

  const activePreset = DAY12_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY12_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => setSandboxResult(runDay12PythonSimulator(sandboxCode, sandboxInputs));

  const handleResetSandbox = () => {
    setSandboxCode(activePreset.code);
    setSandboxInputs(activePreset.defaultInput);
    setSandboxResult(null);
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentUrl.trim() && !assignmentNotes.trim()) {
      setAssignmentStatus('error:Please enter your Personal AI Learning Assistant Python code or paste a link before submitting.');
      return;
    }

    const studentId = session?.studentId || session?._id || session?.id || session?.accessCode || session?.username;
    if (session?.role === 'student' && studentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(studentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'genai_agentic_m12',
            tabId: 'd12_assignment',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 12 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day12_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch { /* ignore */ }

    markSectionDone('d12_assignment', true);
    setAssignmentStatus('success:Day 12 Assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY12_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY12_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day12_quiz', JSON.stringify({
        score: quizScore,
        total: DAY12_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch { /* ignore */ }
    markSectionDone('d12_quiz_summary', true);
  };

  const estWords = tokenSampleText.trim() ? tokenSampleText.trim().split(/\s+/) : [];
  const estTokens = estWords.length ? Math.max(1, Math.round(estWords.length * 1.33)) : 0;

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 12 Completion Bar */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY12_METADATA.module} • Day {DAY12_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 12 Completion: {completedCount} / {DAY12_SECTIONS.length} Sections ({day12Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY12_METADATA.duration} ({DAY12_METADATA.theoryHours} Theory + {DAY12_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day12Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION & OBJECTIVES */}
      {activeTab === 'd12_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Generative AI Era • {DAY12_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY12_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY12_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY12_METADATA.course} • Day {DAY12_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 12: {DAY12_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              Now that you have mastered Python programming, OOP, JSON, APIs, and `.env` secrets across Days 3–11, Day 12 takes you inside the brain of modern Large Language Models—explaining how Transformers generate tokens, how Embeddings power semantic search &amp; RAG, how parameters shape creativity, and how to stop hallucinations!
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 11 &rarr; Day 12 Link:</strong> Day 11 = Calling Web APIs &amp; JSON &bull; Day 12 = Understanding LLM Internals, Tokens, Embeddings, Context Windows &amp; Content Generation.
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Target} title="Day 12 Learning Objectives" subtitle="By the end of Day 12, you will be able to:" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
              {DAY12_OBJECTIVES.map((obj, idx) => (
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
            <SectionHeading icon={Compass} title="Day 12 Learning Sections (7 Steps)" subtitle="Select any section below or proceed sequentially." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY12_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Explain LLMs, tokens, embeddings, context window, temperature, and RAG for a beginner.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d12_intro', 'd12_genai_llms')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: GenAI, LLMs &amp; Models <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: AI/ML/DL/GENAI, LLMs & POPULAR MODELS */}
      {activeTab === 'd12_genai_llms' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Brain} title="1. AI vs Machine Learning vs Deep Learning vs Generative AI" subtitle="How the four concentric layers fit together in modern technology." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: '0.8rem', marginBottom: '1rem' }}>
              {AI_HIERARCHY_CARDS.map((c) => (
                <div key={c.layer} style={{ background: '#eff6ff', borderLeft: '4px solid #2563eb', borderRadius: '10px', padding: '0.9rem' }}>
                  <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '4px', fontSize: '0.92rem' }}>{c.layer}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#1e293b', lineHeight: 1.5 }}>{c.desc}</span>
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Technology</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>How It Works</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Data Used</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Real-World Example</th>
                  </tr>
                </thead>
                <tbody>
                  {AI_COMPARISON_TABLE.map((row) => (
                    <tr key={row.type} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 800, color: '#1d4ed8' }}>{row.type}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#334155' }}>{row.how}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#475569' }}>{row.data}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#065f46', fontWeight: 600 }}>{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Sparkles} title="2. Generative AI Modalities & Traditional vs GenAI" subtitle="Text, Image, Audio, Video, Code, and Multimodal capabilities." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.8rem', marginBottom: '1rem' }}>
              {GENAI_MODALITIES.map((m) => (
                <div key={m.kind} style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#6b21a8', fontSize: '0.89rem', display: 'block', marginBottom: '3px' }}>{m.kind}</strong>
                  <p style={{ margin: '0 0 0.35rem 0', fontSize: '0.81rem', color: '#334155' }}>{m.desc}</p>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#7c3aed' }}>Tools: {m.tools}</span>
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e2e8f0' }}>Aspect</th>
                    <th style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e2e8f0' }}>Traditional AI</th>
                    <th style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e2e8f0' }}>Generative AI</th>
                  </tr>
                </thead>
                <tbody>
                  {TRADITIONAL_VS_GENAI.map((r) => (
                    <tr key={r.aspect} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.6rem 0.85rem', fontWeight: 700 }}>{r.aspect}</td>
                      <td style={{ padding: '0.6rem 0.85rem', color: '#475569' }}>{r.trad}</td>
                      <td style={{ padding: '0.6rem 0.85rem', color: '#6b21a8', fontWeight: 600 }}>{r.gen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Cpu} title="3. How Large Language Models (LLMs) & Transformers Work" subtitle="High-level Transformer pipeline, training vs inference, and next-token prediction." color="#059669" />
            <FlowDiagram title="LLM High-Level Transformer Pipeline" steps={LLM_ARCHITECTURE_DATA.transformerSteps} accent="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.85rem', marginBottom: '0.9rem' }}>
              {LLM_ARCHITECTURE_DATA.concepts.map((c) => (
                <div key={c.title} style={{ background: '#f0fdf4', borderLeft: '4px solid #10b981', borderRadius: '10px', padding: '0.9rem' }}>
                  <strong style={{ color: '#065f46', display: 'block', marginBottom: '4px' }}>{c.title}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#1e293b', lineHeight: 1.5 }}>{c.desc}</span>
                </div>
              ))}
            </div>
            <CodeBlock title="Next-Token Prediction Simulation" code={LLM_ARCHITECTURE_DATA.pythonDemo} language="python" />
            <OutputTerminal output={LLM_ARCHITECTURE_DATA.pythonOutput} />
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Layers} title="4. Popular AI Models & Platforms (Cloud vs Local / Open vs Proprietary)" subtitle="GPT, Gemini, Claude, Llama, DeepSeek, and Mistral comparison." color="#2563eb" />
            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e2e8f0' }}>Model Family</th>
                    <th style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e2e8f0' }}>Organization</th>
                    <th style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e2e8f0' }}>Access Model</th>
                    <th style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e2e8f0' }}>Best Strengths</th>
                  </tr>
                </thead>
                <tbody>
                  {POPULAR_MODELS_TABLE.map((row) => (
                    <tr key={row.model} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.6rem 0.85rem', fontWeight: 800, color: '#0f172a' }}>{row.model}</td>
                      <td style={{ padding: '0.6rem 0.85rem', color: '#475569' }}>{row.maker}</td>
                      <td style={{ padding: '0.6rem 0.85rem', fontWeight: 700, color: row.access.includes('Open') ? '#059669' : '#2563eb' }}>{row.access}</td>
                      <td style={{ padding: '0.6rem 0.85rem', color: '#334155' }}>{row.strength}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d12_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d12_genai_llms', 'd12_tokens_embeddings_params')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Tokens, Embeddings &amp; Safety <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: TOKENS, EMBEDDINGS, CONTEXT WINDOW, PARAMETERS, HALLUCINATIONS & WORKFLOW */}
      {activeTab === 'd12_tokens_embeddings_params' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Sliders} title="5–8. Tokens, Embeddings, Context Windows & Parameters" subtitle="Visual tokenization & embedding pipelines plus runnable Python intuitions." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <FlowDiagram title="Tokenization Diagram" steps={TOKEN_EMBEDDING_DIAGRAMS.tokenSteps} accent="#2563eb" />
              <FlowDiagram title="Embeddings & RAG Vector Flow" steps={TOKEN_EMBEDDING_DIAGRAMS.embeddingSteps} accent="#7c3aed" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {TOKENS_CONTEXT_PARAMS.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>{item.desc}</p>
                  <CodeBlock title="Python Demo" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Shield} title="9. AI Hallucinations, Bias & Responsible Verification" subtitle="Why AI invents confident errors and how engineers mitigate them." color="#dc2626" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem' }}>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'block', marginBottom: '0.4rem' }}>Why Hallucinations &amp; Bias Occur</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {HALLUCINATION_GUIDE.why.map((w) => <li key={w}>{w}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#166534', display: 'block', marginBottom: '0.4rem' }}>How to Reduce Hallucinations</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#14532d', lineHeight: 1.55 }}>
                  {HALLUCINATION_GUIDE.fixes.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Sparkles} title="10. Complete Generative AI Application Workflow" subtitle="End-to-end journey from user prompt to verified response." color="#059669" />
            <FlowDiagram title="Generative AI App Pipeline" steps={GENAI_APP_WORKFLOW} accent="#059669" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d12_genai_llms')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: GenAI &amp; LLMs
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d12_tokens_embeddings_params', 'd12_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Token Estimator, Sandbox &amp; Exercises <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: TOKEN ESTIMATION ACTIVITY, PYTHON SANDBOX & 13 EXERCISES */}
      {activeTab === 'd12_practice_sandbox' && (
        <div>
          {/* Interactive Live Token Estimation Activity */}
          <div style={BOX_STYLE}>
            <SectionHeading icon={Sliders} title="Interactive Activity: Live Token & Context Window Estimator" subtitle="Type any prompt below to inspect words, approximate tokens, and split tokens instantly." color="#7c3aed" />
            <textarea
              rows={2}
              value={tokenSampleText}
              onChange={(e) => setTokenSampleText(e.target.value)}
              style={{ width: '100%', padding: '0.7rem 0.85rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', marginBottom: '0.75rem' }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.7rem' }}>
                <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700 }}>Word Count</div>
                <strong style={{ fontSize: '1.2rem', color: '#0f172a' }}>{estWords.length}</strong>
              </div>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '0.7rem' }}>
                <div style={{ fontSize: '0.74rem', color: '#1d4ed8', fontWeight: 700 }}>Approx Tokens (~1.33x)</div>
                <strong style={{ fontSize: '1.2rem', color: '#1e3a8a' }}>{estTokens}</strong>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.7rem' }}>
                <div style={{ fontSize: '0.74rem', color: '#15803d', fontWeight: 700 }}>8K Window Used</div>
                <strong style={{ fontSize: '1.2rem', color: '#166534' }}>{((estTokens / 8000) * 100).toFixed(2)}%</strong>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {estWords.slice(0, 24).map((w, i) => (
                <span key={`${w}-${i}`} style={{ background: i % 2 === 0 ? '#dbeafe' : '#ede9fe', color: '#1e293b', padding: '3px 8px', borderRadius: '6px', fontFamily: 'monospace', fontSize: '0.78rem', fontWeight: 700 }}>
                  {w}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive LLM Python Sandbox */}
          <div style={BOX_STYLE}>
            <SectionHeading icon={Code} title="Interactive Python LLM & Token Sandbox" subtitle="Run token estimators, temperature config selectors, RAG lookup, and mock LLM clients in browser." color="#2563eb" />
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              {DAY12_SANDBOX_EXERCISES.map((ex) => (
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
                Simulated <code>input()</code> values (comma-separated):
              </label>
              <input
                type="text"
                value={sandboxInputs}
                onChange={(e) => setSandboxInputs(e.target.value)}
                style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'monospace', fontSize: '0.84rem', marginBottom: '0.75rem', background: '#ffffff' }}
              />

              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                Python LLM Code Editor (Editable):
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
                  onClick={() => handleCopy('d12_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd12_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd12_sandbox' ? 'Copied' : 'Copy for VS Code'}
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

          {/* 13 Hands-on Exercises */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading icon={Cpu} title="12. Hands-On Exercises (5 Beginner • 5 Intermediate • 3 Challenge)" subtitle="Practice tokens, temperature configs, RAG grounding, and prompt templates." color="#059669" />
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
              {DAY12_EXERCISES.filter(e => exerciseFilter === 'All' || e.level === exerciseFilter).map((ex) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d12_tokens_embeddings_params')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Tokens, RAG &amp; Safety
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d12_practice_sandbox', 'd12_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Smart AI Content Generator <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL PROJECT — SMART AI CONTENT GENERATOR */}
      {activeTab === 'd12_project' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Sparkles} title={`11. ${CONTENT_GENERATOR_PROJECT.title}`} subtitle={CONTENT_GENERATOR_PROJECT.subtitle} color="#7c3aed" />

            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>Simulated AI Responses Notice:</strong> This starter version runs completely offline using simulated responses (no paid API key required). A dedicated <code>call_llm_engine()</code> hook lets you connect OpenAI, Gemini, or Claude later in 5 lines of code!
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginTop: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '0.4rem' }}>Application Requirements</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {CONTENT_GENERATOR_PROJECT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Selection" output={CONTENT_GENERATOR_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Output" output={CONTENT_GENERATOR_PROJECT.expectedOutput} />
            </div>

            <button
              type="button"
              onClick={() => setShowProjectCode(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {showProjectCode ? <EyeOff size={15} /> : <Eye size={15} />}
              {showProjectCode ? 'Hide Project Solution' : 'View Smart AI Content Generator Reference Code'}
            </button>

            {showProjectCode && (
              <div style={{ marginTop: '0.85rem' }}>
                <CodeBlock title="smart_ai_content_generator.py" code={CONTENT_GENERATOR_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Architecture &amp; Future Real-API Upgrade:</strong>
                  <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {CONTENT_GENERATOR_PROJECT.walkthrough.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d12_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Sandbox &amp; Exercises
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d12_project', 'd12_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Day 12 Assignment &amp; Assessment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: DAY 12 ASSIGNMENT & ASSESSMENT */}
      {activeTab === 'd12_assignment' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={PenTool} title={`14. ${DAY12_ASSIGNMENT.title}`} subtitle="Combine OOP, JSON history, and mock LLM architecture ready for future real APIs." color="#d97706" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Requirements:</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {DAY12_ASSIGNMENT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input Flow" output={DAY12_ASSIGNMENT.sampleInput} />
              <OutputTerminal label="Expected Output" output={DAY12_ASSIGNMENT.expectedOutput} />
            </div>

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 12 Assignment
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to personal_learning_assistant.py & screenshots"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your Personal AI Learning Assistant Python OOP code or answers here..."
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
            <SectionHeading icon={HelpCircle} title="13. Knowledge Assessment: Short Answers, Coding & Real-World Scenario" subtitle="Test your LLM fundamentals before taking the 10-MCQ quiz." color="#7c3aed" />
            <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1.15rem' }}>
              {DAY12_SHORT_ANSWERS.map((item, idx) => {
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
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem', marginBottom: '1.15rem' }}>
              {DAY12_CODING_QUESTIONS.map((cq) => {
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

            <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ color: '#92400e', fontSize: '0.93rem', display: 'block', marginBottom: '0.35rem' }}>
                {DAY12_SCENARIO_QUESTION.title}
              </strong>
              <p style={{ margin: '0 0 0.65rem 0', fontSize: '0.84rem', color: '#78350f', lineHeight: 1.55 }}>
                {DAY12_SCENARIO_QUESTION.scenario}
              </p>
              <button
                type="button"
                onClick={() => setShowScenarioAnswer(prev => !prev)}
                style={{ padding: '5px 11px', borderRadius: '7px', border: '1px solid #d97706', background: '#ffffff', color: '#92400e', fontSize: '0.79rem', fontWeight: 700, cursor: 'pointer' }}
              >
                {showScenarioAnswer ? 'Hide Recommended Fixes' : 'Reveal Recommended Architecture Fixes'}
              </button>
              {showScenarioAnswer && (
                <ul style={{ margin: '0.65rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.83rem', color: '#0f172a', lineHeight: 1.6 }}>
                  {DAY12_SCENARIO_QUESTION.solutionPoints.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d12_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Smart Content Generator
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d12_assignment', 'd12_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 10-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 10-MCQ QUIZ & DAY 12 SUMMARY */}
      {activeTab === 'd12_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading icon={CheckCircle} title="13. Knowledge Assessment: 10-MCQ Quiz" subtitle="Answers remain hidden until submitted. Submit to view score, explanations, or retry." color="#2563eb" />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY12_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY12_MCQS.length}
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
                    Review Incorrect Only ({DAY12_MCQS.length - quizScore})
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
              {DAY12_MCQS.map((item, qIdx) => {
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
                {answeredCount < DAY12_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY12_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY12_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY12_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY12_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY12_MCQS.length})
                </button>
              </div>
            )}
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Lightbulb} title="15. Day 12 Summary, AI Terminology & Revision Questions" subtitle="Recap Generative AI workflow, key terms, mistakes to avoid, and takeaways." color="#059669" />
            <FlowDiagram title="Generative AI App Workflow Recap" steps={GENAI_APP_WORKFLOW} accent="#059669" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem', marginBottom: '1rem' }}>
              {DAY12_SUMMARY.terminology.map((t) => (
                <div key={t.term} style={{ background: '#eff6ff', borderRadius: '10px', padding: '0.75rem 0.9rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.88rem', display: 'block' }}>{t.term}</strong>
                  <span style={{ fontSize: '0.8rem', color: '#1e293b' }}>{t.def}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Concepts &amp; Takeaways</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY12_SUMMARY.keyConcepts.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
                  <AlertTriangle size={16} /> Common Mistakes
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY12_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Questions:</strong>
              <ol style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY12_SUMMARY.revisionQuestions.map((rq) => <li key={rq}>{rq}</li>)}
              </ol>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d12_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Assessment
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d12_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d12_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d12_quiz_summary') ? 'Day 12 Completed' : 'Mark Day 12 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
