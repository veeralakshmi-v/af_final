import React, { useState } from 'react';
import {
  CheckCircle, Cpu, Layers, Code, Sliders, Zap, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check, Search,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target, Award,
  RotateCcw, Send, Play, Eye, EyeOff, Compass
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY9_SECTIONS,
  DAY9_METADATA,
  DAY9_OBJECTIVES,
  FUNCTION_INTRO_DATA,
  CREATING_CALLING_DATA,
  PARAMS_ARGS_DATA,
  RETURN_STATEMENT_DATA,
  PRINT_VS_RETURN_ROWS,
  VARIABLE_SCOPE_DATA,
  LAMBDA_DATA,
  LAMBDA_VS_DEF_ROWS,
  BUILTIN_FUNCTIONS_9,
  BILLING_CALCULATOR_PROJECT
} from './day9Data';
import {
  DAY9_SANDBOX_EXERCISES,
  DAY9_EXERCISES,
  DAY9_MCQS,
  DAY9_SHORT_ANSWERS,
  DAY9_CODING_QUESTIONS,
  DAY9_ASSIGNMENT,
  DAY9_SUMMARY
} from './day9PracticeData';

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

class BreakSignal {}
class ContinueSignal {}
class ReturnSignal {
  constructor(val) {
    this.value = val;
  }
}
class PyTuple {
  constructor(items) {
    this.items = items;
  }
}
class PyDict {
  constructor(entries = []) {
    this.map = {};
    entries.forEach(([k, v]) => {
      this.map[String(k)] = v;
    });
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
        if ((tok === '+' || tok === '-') && /[+\-*/%<=([,]/.test(expr.slice(0, idx).trim().slice(-1))) continue;
        return { op: tok, idx };
      }
    }
  }
  return null;
}

function findCallMatch(expr) {
  if (!expr.endsWith(')')) return null;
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
    if (ch === ')') depth++;
    else if (ch === '(') {
      depth--;
      if (depth === 0) {
        const fnName = expr.slice(0, i).trim();
        if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(fnName)) {
          return { fnName, argsStr: expr.slice(i + 1, -1) };
        }
        return null;
      }
    }
  }
  return null;
}

function findMethodCallMatch(expr) {
  if (!expr.endsWith(')')) return null;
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
    if (ch === ')') depth++;
    else if (ch === '(') {
      depth--;
      if (depth === 0) {
        const prefix = expr.slice(0, i).trim();
        const dotIdx = prefix.lastIndexOf('.');
        if (dotIdx > 0) {
          const objExpr = prefix.slice(0, dotIdx).trim();
          const methodName = prefix.slice(dotIdx + 1).trim();
          if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(methodName)) {
            return { objExpr, methodName, argsStr: expr.slice(i + 1, -1) };
          }
        }
        return null;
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
    if (quote) {
      if (ch === quote && expr[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0 && i < expr.length - 1) return false;
    }
  }
  return depth === 0;
}

function formatPyType(val) {
  if (val === null) return "<class 'NoneType'>";
  if (typeof val === 'boolean') return "<class 'bool'>";
  if (val instanceof PyTuple) return "<class 'tuple'>";
  if (val instanceof PyDict) return "<class 'dict'>";
  if (Array.isArray(val)) return "<class 'list'>";
  if (typeof val === 'number') return Number.isInteger(val) ? "<class 'int'>" : "<class 'float'>";
  return "<class 'str'>";
}

function formatPyValue(val, repr = false) {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (val instanceof PyTuple) return `(${val.items.map(v => formatPyValue(v, true)).join(', ')})`;
  if (val instanceof PyDict) {
    const pairs = Object.entries(val.map).map(([k, v]) => `'${k}': ${formatPyValue(v, true)}`);
    return `{${pairs.join(', ')}}`;
  }
  if (Array.isArray(val)) return `[${val.map(v => formatPyValue(v, true)).join(', ')}]`;
  if (typeof val === 'number') return Object.is(val, -0) ? '0' : String(val);
  return repr ? `'${String(val)}'` : String(val);
}

function buildRange(args, lineNo) {
  let start = 0;
  let stop = 0;
  let step = 1;
  if (args.length === 1) stop = args[0];
  else if (args.length === 2) [start, stop] = args;
  else if (args.length === 3) [start, stop, step] = args;
  else throw new Error(`TypeError on line ${lineNo}: range expected 1 to 3 args`);
  if (step === 0) throw new Error(`ValueError on line ${lineNo}: range() step must not be 0`);
  const arr = [];
  if (step > 0) for (let x = start; x < stop && arr.length < 1500; x += step) arr.push(x);
  else for (let x = start; x > stop && arr.length < 1500; x += step) arr.push(x);
  return arr;
}

// Browser Python Day 9 Sandbox: supports def, return (single & multi-value unpacking),
// default/keyword/*args/**kwargs, lambda, global/local scope, built-ins, dicts, lists, tuples, strings & f-strings.
function runDay9PythonSimulator(source, simInputsRaw) {
  const inputsQueue = simInputsRaw ? simInputsRaw.split(',').map(s => s.trim()) : [];
  let inputIdx = 0;
  const globalVars = {};
  const outLines = [];
  let totalSteps = 0;
  const MAX_STEPS = 2500;

  const tickStep = (lineNo) => {
    totalSteps++;
    if (totalSteps > MAX_STEPS) {
      throw new Error(`ExecutionLimit (line ${lineNo}): Stopped after ${MAX_STEPS} steps.`);
    }
  };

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

  const getVar = (name, scopes, lineNo) => {
    for (let s = scopes.length - 1; s >= 0; s--) {
      if (name in scopes[s].vars) return scopes[s].vars[name];
    }
    throw new Error(`NameError on line ${lineNo}: name '${name}' is not defined`);
  };

  const setVar = (name, val, scopes) => {
    const currScope = scopes[scopes.length - 1];
    if (currScope.globals && currScope.globals.has(name)) {
      scopes[0].vars[name] = val;
    } else {
      currScope.vars[name] = val;
    }
  };

  const splitRawArgsNamed = (rawArgList, scopes, lineNo) => {
    const posVals = [];
    const kwVals = {};
    for (const rawArg of rawArgList) {
      let eq = -1;
      let q = null;
      let depth = 0;
      for (let i = 0; i < rawArg.length; i++) {
        const ch = rawArg[i];
        if (q) {
          if (ch === q && rawArg[i - 1] !== '\\') q = null;
        } else if (ch === '"' || ch === "'") q = ch;
        else if (ch === '(' || ch === '[' || ch === '{') depth++;
        else if (ch === ')' || ch === ']' || ch === '}') depth--;
        else if (ch === '=' && depth === 0 && rawArg[i + 1] !== '=' && !'!<>=+-*/%'.includes(rawArg[i - 1])) {
          eq = i;
          break;
        }
      }
      if (eq > 0) {
        const k = rawArg.slice(0, eq).trim();
        kwVals[k] = evalExpr(rawArg.slice(eq + 1), scopes, lineNo);
      } else {
        posVals.push(evalExpr(rawArg, scopes, lineNo));
      }
    }
    return { posVals, kwVals };
  };

  const invokeCallable = (callable, rawArgList, scopes, lineNo) => {
    if (scopes.length > 35) throw new Error(`RecursionError on line ${lineNo}: maximum call depth exceeded`);
    const { posVals, kwVals } = splitRawArgsNamed(rawArgList, scopes, lineNo);

    const fnScope = { vars: {}, globals: new Set() };
    let posCursor = 0;
    let extraArgsName = null;
    let extraKwName = null;

    for (const p of callable.params) {
      if (p.kind === 'args') {
        extraArgsName = p.name;
      } else if (p.kind === 'kwargs') {
        extraKwName = p.name;
      } else if (posCursor < posVals.length) {
        fnScope.vars[p.name] = posVals[posCursor++];
      } else if (p.name in kwVals) {
        fnScope.vars[p.name] = kwVals[p.name];
        delete kwVals[p.name];
      } else if (p.hasDefault) {
        fnScope.vars[p.name] = evalExpr(p.defaultExpr, scopes, lineNo);
      } else {
        throw new Error(`TypeError on line ${lineNo}: ${callable.name}() missing required argument '${p.name}'`);
      }
    }

    if (extraArgsName) fnScope.vars[extraArgsName] = new PyTuple(posVals.slice(posCursor));
    else if (posCursor < posVals.length) {
      throw new Error(`TypeError on line ${lineNo}: ${callable.name}() received too many positional arguments`);
    }

    if (extraKwName) {
      fnScope.vars[extraKwName] = new PyDict(Object.entries(kwVals));
    } else if (Object.keys(kwVals).length > 0) {
      const bad = Object.keys(kwVals)[0];
      throw new Error(`TypeError on line ${lineNo}: ${callable.name}() got unexpected keyword argument '${bad}'`);
    }

    const nextScopes = [...scopes, fnScope];
    if (callable.isLambda) {
      return evalExpr(callable.bodyExpr, nextScopes, lineNo);
    }
    try {
      execBlock(callable.bodyLines, 0, callable.bodyIndent, nextScopes);
      return null;
    } catch (sig) {
      if (sig instanceof ReturnSignal) return sig.value;
      throw sig;
    }
  };

  function parseParamList(raw) {
    if (!raw.trim()) return [];
    return splitTopLevelArgs(raw).map(p => {
      if (p.startsWith('**')) return { name: p.slice(2).trim(), kind: 'kwargs' };
      if (p.startsWith('*')) return { name: p.slice(1).trim(), kind: 'args' };
      const eqIdx = p.indexOf('=');
      if (eqIdx > 0) {
        return { name: p.slice(0, eqIdx).trim(), kind: 'param', hasDefault: true, defaultExpr: p.slice(eqIdx + 1).trim() };
      }
      return { name: p.trim(), kind: 'param', hasDefault: false };
    });
  }

  const evalExpr = (rawExpr, scopes, lineNo) => {
    const expr = rawExpr.trim();
    if (!expr) throw new Error(`SyntaxError on line ${lineNo}: invalid syntax`);

    if (expr.startsWith('lambda ')) {
      const colonIdx = expr.indexOf(':');
      if (colonIdx < 0) throw new Error(`SyntaxError on line ${lineNo}: expected ':' in lambda`);
      const paramsPart = expr.slice(7, colonIdx).trim();
      const bodyExpr = expr.slice(colonIdx + 1).trim();
      return { isCallable: true, isLambda: true, name: '<lambda>', params: parseParamList(paramsPart), bodyExpr };
    }

    const orHit = findTopLevelToken(expr, ['or'], false);
    if (orHit) {
      const l = evalExpr(expr.slice(0, orHit.idx), scopes, lineNo);
      return l ? l : evalExpr(expr.slice(orHit.idx + 2), scopes, lineNo);
    }

    const andHit = findTopLevelToken(expr, ['and'], false);
    if (andHit) {
      const l = evalExpr(expr.slice(0, andHit.idx), scopes, lineNo);
      return !l ? l : evalExpr(expr.slice(andHit.idx + 3), scopes, lineNo);
    }

    if (expr.startsWith('not ') || expr.startsWith('not(')) {
      return !evalExpr(expr.slice(3), scopes, lineNo);
    }

    const cmpHit = findTopLevelToken(expr, ['not in', 'is not', '==', '!=', '>=', '<=', '>', '<', 'in', 'is'], false);
    if (cmpHit) {
      const l = evalExpr(expr.slice(0, cmpHit.idx), scopes, lineNo);
      const r = evalExpr(expr.slice(cmpHit.idx + cmpHit.op.length), scopes, lineNo);
      switch (cmpHit.op) {
        case '==': return l === r;
        case '!=': return l !== r;
        case '>': return l > r;
        case '<': return l < r;
        case '>=': return l >= r;
        case '<=': return l <= r;
        case 'in':
          if (r instanceof PyDict) return String(l) in r.map;
          if (r instanceof PyTuple) return r.items.includes(l);
          return typeof r === 'string' ? r.includes(String(l)) : Array.isArray(r) ? r.includes(l) : false;
        case 'not in':
          if (r instanceof PyDict) return !(String(l) in r.map);
          if (r instanceof PyTuple) return !r.items.includes(l);
          return typeof r === 'string' ? !r.includes(String(l)) : Array.isArray(r) ? !r.includes(l) : true;
        case 'is': return l === r;
        case 'is not': return l !== r;
        default: break;
      }
    }

    const addHit = findTopLevelToken(expr, ['+', '-'], true);
    if (addHit) {
      const l = evalExpr(expr.slice(0, addHit.idx), scopes, lineNo);
      const r = evalExpr(expr.slice(addHit.idx + 1), scopes, lineNo);
      if (addHit.op === '+') {
        if (typeof l === 'string' && typeof r === 'string') return l + r;
        if (typeof l === 'number' && typeof r === 'number') return l + r;
        if (Array.isArray(l) && Array.isArray(r)) return [...l, ...r];
        throw new Error(`TypeError on line ${lineNo}: unsupported operand type(s) for +`);
      }
      if (typeof l === 'number' && typeof r === 'number') return l - r;
      throw new Error(`TypeError on line ${lineNo}: unsupported operand type(s) for -`);
    }

    const mulHit = findTopLevelToken(expr, ['//', '*', '/', '%'], true);
    if (mulHit) {
      const l = evalExpr(expr.slice(0, mulHit.idx), scopes, lineNo);
      const r = evalExpr(expr.slice(mulHit.idx + mulHit.op.length), scopes, lineNo);
      if (mulHit.op === '*') {
        if (typeof l === 'string' && typeof r === 'number') return l.repeat(Math.max(0, r));
        if (typeof l === 'number' && typeof r === 'number') return l * r;
        throw new Error(`TypeError on line ${lineNo}: unsupported operand for *`);
      }
      if (typeof l !== 'number' || typeof r !== 'number') throw new Error(`TypeError on line ${lineNo}: non-numeric operand`);
      if (r === 0) throw new Error(`ZeroDivisionError on line ${lineNo}: division by zero`);
      if (mulHit.op === '/') return l / r;
      if (mulHit.op === '//') return Math.floor(l / r);
      return ((l % r) + r) % r;
    }

    const powHit = findTopLevelToken(expr, ['**'], false);
    if (powHit) {
      const l = evalExpr(expr.slice(0, powHit.idx), scopes, lineNo);
      const r = evalExpr(expr.slice(powHit.idx + 2), scopes, lineNo);
      return l ** r;
    }

    if (isWrappedEntirely(expr, '(', ')')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return new PyTuple([]);
      const items = splitTopLevelArgs(inner);
      if (items.length > 1) return new PyTuple(items.map(it => evalExpr(it, scopes, lineNo)));
      return evalExpr(items[0], scopes, lineNo);
    }

    if (isWrappedEntirely(expr, '[', ']')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevelArgs(inner).map(item => evalExpr(item, scopes, lineNo));
    }

    if (isWrappedEntirely(expr, '{', '}')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return new PyDict([]);
      const entries = splitTopLevelArgs(inner).map(pair => {
        const colonIdx = pair.indexOf(':');
        if (colonIdx < 0) throw new Error(`SyntaxError on line ${lineNo}: expected ':' in dict`);
        return [evalExpr(pair.slice(0, colonIdx), scopes, lineNo), evalExpr(pair.slice(colonIdx + 1), scopes, lineNo)];
      });
      return new PyDict(entries);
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

    // Method Calls: obj.method(args)
    const methodHit = findMethodCallMatch(expr);
    if (methodHit) {
      const { objExpr, methodName, argsStr } = methodHit;
      const obj = evalExpr(objExpr, scopes, lineNo);
      const args = argsStr.trim() ? splitTopLevelArgs(argsStr).map(a => evalExpr(a, scopes, lineNo)) : [];

      if (obj instanceof PyDict) {
        if (methodName === 'keys') return Object.keys(obj.map);
        if (methodName === 'values') return Object.values(obj.map);
        if (methodName === 'items') return Object.entries(obj.map).map(([k, v]) => new PyTuple([k, v]));
        if (methodName === 'get') {
          const k = String(args[0]);
          return k in obj.map ? obj.map[k] : (args.length > 1 ? args[1] : null);
        }
        if (methodName === 'pop') {
          const k = String(args[0]);
          const val = obj.map[k];
          delete obj.map[k];
          return val;
        }
        if (methodName === 'clear') { obj.map = {}; return null; }
      }
      if (typeof obj === 'string') {
        if (methodName === 'strip') return obj.trim();
        if (methodName === 'upper') return obj.toUpperCase();
        if (methodName === 'lower') return obj.toLowerCase();
        if (methodName === 'title') return obj.replace(/\b\w/g, c => c.toUpperCase());
        if (methodName === 'replace') return obj.split(String(args[0])).join(String(args[1]));
        if (methodName === 'split') return args.length ? obj.split(String(args[0])) : obj.trim().split(/\s+/);
        if (methodName === 'join') {
          const listArg = args[0] instanceof PyTuple ? args[0].items : args[0];
          return listArg.map(x => formatPyValue(x)).join(obj);
        }
      }
      if (Array.isArray(obj)) {
        if (methodName === 'append') { obj.push(args[0]); return null; }
        if (methodName === 'pop') return args.length ? obj.splice(args[0], 1)[0] : obj.pop();
        if (methodName === 'sort') {
          obj.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
          return null;
        }
      }
      throw new Error(`AttributeError on line ${lineNo}: object has no attribute '${methodName}'`);
    }

    // Subscript lookup var[idx]
    const idxMatch = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)\[([^\]]+)\]$/);
    if (idxMatch) {
      const container = getVar(idxMatch[1], scopes, lineNo);
      const key = evalExpr(idxMatch[2], scopes, lineNo);
      if (container instanceof PyDict) {
        if (!(String(key) in container.map)) throw new Error(`KeyError on line ${lineNo}: '${key}'`);
        return container.map[String(key)];
      }
      const seq = container instanceof PyTuple ? container.items : container;
      const pos = key < 0 ? seq.length + key : key;
      return seq[pos];
    }

    // Function Calls (built-ins + user-defined / lambdas)
    const callHit = findCallMatch(expr);
    if (callHit) {
      const { fnName, argsStr } = callHit;
      const rawArgs = argsStr.trim() ? splitTopLevelArgs(argsStr) : [];

      if (fnName === 'print') {
        outLines.push(rawArgs.map(a => formatPyValue(evalExpr(a, scopes, lineNo))).join(' '));
        return null;
      }
      if (fnName === 'input') {
        const promptText = rawArgs[0] ? String(evalExpr(rawArgs[0], scopes, lineNo)) : '';
        const provided = inputsQueue[inputIdx] !== undefined ? inputsQueue[inputIdx] : '0';
        inputIdx++;
        if (promptText) outLines.push(`${promptText}${provided}`);
        return String(provided);
      }
      if (fnName === 'range') {
        return buildRange(rawArgs.map(a => evalExpr(a, scopes, lineNo)), lineNo);
      }
      if (fnName === 'sorted') {
        const { posVals, kwVals } = splitRawArgsNamed(rawArgs, scopes, lineNo);
        const seq = posVals[0] instanceof PyTuple ? [...posVals[0].items] : [...posVals[0]];
        const keyFn = kwVals.key;
        const rev = Boolean(kwVals.reverse);
        seq.sort((a, b) => {
          const ka = keyFn ? invokeCallable(keyFn, [JSON.stringify(a)], scopes, lineNo) : a;
          const kb = keyFn ? invokeCallable(keyFn, [JSON.stringify(b)], scopes, lineNo) : b;
          const cmp = ka < kb ? -1 : ka > kb ? 1 : 0;
          return rev ? -cmp : cmp;
        });
        return seq;
      }
      if (fnName === 'enumerate') {
        const { posVals, kwVals } = splitRawArgsNamed(rawArgs, scopes, lineNo);
        const seq = posVals[0] instanceof PyTuple ? posVals[0].items : posVals[0];
        const startVal = kwVals.start !== undefined ? kwVals.start : (posVals[1] ?? 0);
        return seq.map((val, idx) => new PyTuple([startVal + idx, val]));
      }

      const evalArgs = rawArgs.map(a => evalExpr(a, scopes, lineNo));
      if (fnName === 'type') return formatPyType(evalArgs[0]);
      if (fnName === 'str') return formatPyValue(evalArgs[0]);
      if (fnName === 'bool') return Boolean(evalArgs[0]);
      if (fnName === 'list') return evalArgs[0] instanceof PyTuple ? [...evalArgs[0].items] : [...evalArgs[0]];
      if (fnName === 'len') {
        const x = evalArgs[0];
        if (x instanceof PyDict) return Object.keys(x.map).length;
        if (x instanceof PyTuple) return x.items.length;
        return x?.length ?? 0;
      }
      if (fnName === 'abs') return Math.abs(evalArgs[0]);
      if (fnName === 'pow') return evalArgs[0] ** evalArgs[1];
      if (fnName === 'round') {
        const digits = evalArgs[1] ?? 0;
        const factor = 10 ** digits;
        return Math.round(evalArgs[0] * factor) / factor;
      }
      if (fnName === 'sum') {
        const first = evalArgs[0];
        const arr = first instanceof PyTuple ? first.items : Array.isArray(first) ? first : evalArgs;
        const base = arr.reduce((a, b) => a + b, 0);
        return Array.isArray(first) || first instanceof PyTuple ? base + (evalArgs[1] ?? 0) : base;
      }
      if (fnName === 'min') {
        const first = evalArgs[0];
        const arr = first instanceof PyTuple ? first.items : Array.isArray(first) ? first : evalArgs;
        return Math.min(...arr);
      }
      if (fnName === 'max') {
        const first = evalArgs[0];
        const arr = first instanceof PyTuple ? first.items : Array.isArray(first) ? first : evalArgs;
        return Math.max(...arr);
      }
      if (fnName === 'int') {
        const val = evalArgs[0];
        if (typeof val === 'number') return Math.trunc(val);
        if (typeof val === 'string' && /^-?\d+$/.test(val.trim())) return parseInt(val.trim(), 10);
        throw new Error(`ValueError on line ${lineNo}: invalid literal for int(): '${val}'`);
      }
      if (fnName === 'float') {
        const val = evalArgs[0];
        if (typeof val === 'number') return val;
        if (typeof val === 'string' && /^-?\d+(\.\d+)?$/.test(val.trim())) return parseFloat(val.trim());
        throw new Error(`ValueError on line ${lineNo}: could not convert string to float: '${val}'`);
      }

      const target = getVar(fnName, scopes, lineNo);
      if (!target || !target.isCallable) {
        throw new Error(`TypeError on line ${lineNo}: '${fnName}' object is not callable`);
      }
      return invokeCallable(target, rawArgs, scopes, lineNo);
    }

    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) {
      return getVar(expr, scopes, lineNo);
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

  const findChildSpan = (linesArr, bodyStart, parentIndent, headerLineNo) => {
    if (bodyStart >= linesArr.length || linesArr[bodyStart].indent <= parentIndent) {
      throw new Error(`IndentationError on line ${headerLineNo + 1}: expected an indented block`);
    }
    const bodyIndent = linesArr[bodyStart].indent;
    let scan = bodyStart;
    while (scan < linesArr.length && linesArr[scan].indent >= bodyIndent) scan++;
    return { bodyIndent, endIdx: scan };
  };

  const execBlock = (linesArr, startIdx, expectedIndent, scopes) => {
    let idx = startIdx;
    while (idx < linesArr.length) {
      const curr = linesArr[idx];
      if (curr.indent < expectedIndent) return idx;
      if (curr.indent > expectedIndent) throw new Error(`IndentationError on line ${curr.lineNo}: unexpected indent`);
      tickStep(curr.lineNo);

      const stmt = curr.text;

      if (stmt === 'break') throw new BreakSignal();
      if (stmt === 'continue') throw new ContinueSignal();
      if (stmt === 'pass') { idx++; continue; }

      if (stmt.startsWith('global ')) {
        const gNames = stmt.slice(7).split(',').map(s => s.trim()).filter(Boolean);
        const currScope = scopes[scopes.length - 1];
        if (currScope.globals) gNames.forEach(n => currScope.globals.add(n));
        idx++;
        continue;
      }

      if (stmt === 'return' || stmt.startsWith('return ')) {
        const rest = stmt.slice(6).trim();
        if (!rest) throw new ReturnSignal(null);
        const parts = splitTopLevelArgs(rest);
        const val = parts.length > 1
          ? new PyTuple(parts.map(p => evalExpr(p, scopes, curr.lineNo)))
          : evalExpr(parts[0], scopes, curr.lineNo);
        throw new ReturnSignal(val);
      }

      if (stmt.startsWith('def ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const defMatch = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
        if (!defMatch) throw new Error(`SyntaxError on line ${curr.lineNo}: invalid function definition`);
        const [, fnName, paramsStr] = defMatch;
        const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, curr.lineNo);
        const fnObj = {
          isCallable: true,
          isLambda: false,
          name: fnName,
          params: parseParamList(paramsStr),
          bodyLines: linesArr.slice(idx + 1, endIdx),
          bodyIndent
        };
        setVar(fnName, fnObj, scopes);
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('for ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const forMatch = stmt.slice(4, -1).match(/^(.+?)\s+in\s+([\s\S]+)$/);
        if (!forMatch) throw new Error(`SyntaxError on line ${curr.lineNo}: invalid for header`);
        const loopVars = splitTopLevelArgs(forMatch[1]);
        const iterable = evalExpr(forMatch[2], scopes, curr.lineNo);
        const items = typeof iterable === 'string'
          ? iterable.split('')
          : iterable instanceof PyTuple
            ? iterable.items
            : Array.isArray(iterable)
              ? iterable
              : (iterable instanceof PyDict ? Object.keys(iterable.map) : null);
        if (!items) throw new Error(`TypeError on line ${curr.lineNo}: object is not iterable`);
        const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, curr.lineNo);
        for (const item of items) {
          tickStep(curr.lineNo);
          if (loopVars.length > 1 && item instanceof PyTuple) {
            loopVars.forEach((v, k) => setVar(v, item.items[k], scopes));
          } else {
            setVar(loopVars[0], item, scopes);
          }
          try {
            execBlock(linesArr, idx + 1, bodyIndent, scopes);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('while ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const condExpr = stmt.slice(6, -1).trim();
        const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, curr.lineNo);
        while (evalExpr(condExpr, scopes, curr.lineNo)) {
          tickStep(curr.lineNo);
          try {
            execBlock(linesArr, idx + 1, bodyIndent, scopes);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('if ') || stmt === 'if:') {
        const chainStart = idx;
        let handled = false;
        while (idx < linesArr.length && linesArr[idx].indent === expectedIndent) {
          const branch = linesArr[idx];
          const bText = branch.text;
          const isIf = idx === chainStart;
          const isElif = bText.startsWith('elif ');
          const isElse = bText.startsWith('else');
          if (idx > chainStart && !isElif && !isElse) break;
          if (!bText.endsWith(':')) throw new Error(`SyntaxError on line ${branch.lineNo}: expected ':'`);
          let take = false;
          if (!handled) {
            if (isElse) {
              if (bText !== 'else:') throw new Error(`SyntaxError on line ${branch.lineNo}: expected 'else:'`);
              take = true;
            } else {
              take = Boolean(evalExpr(isIf ? bText.slice(3, -1) : bText.slice(5, -1), scopes, branch.lineNo));
            }
          }
          const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, branch.lineNo);
          if (take) {
            handled = true;
            execBlock(linesArr, idx + 1, bodyIndent, scopes);
          }
          idx = endIdx;
          if (isElse) break;
        }
        continue;
      }

      const augMatch = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=|\/=)\s*([\s\S]+)$/);
      if (augMatch) {
        const [, vName, op, rhs] = augMatch;
        const currVal = getVar(vName, scopes, curr.lineNo);
        const rVal = evalExpr(rhs, scopes, curr.lineNo);
        if (op === '+=') setVar(vName, currVal + rVal, scopes);
        else if (op === '-=') setVar(vName, currVal - rVal, scopes);
        else if (op === '*=') setVar(vName, currVal * rVal, scopes);
        else {
          if (rVal === 0) throw new Error(`ZeroDivisionError on line ${curr.lineNo}: division by zero`);
          setVar(vName, currVal / rVal, scopes);
        }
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
        else if (depth === 0 && ch === '=' && stmt[j + 1] !== '=' && !'!<>=+-*/%'.includes(stmt[j - 1])) {
          eqIdx = j;
          break;
        }
      }

      if (eqIdx > 0) {
        const lhs = stmt.slice(0, eqIdx).trim();
        const rhsVal = evalExpr(stmt.slice(eqIdx + 1), scopes, curr.lineNo);
        const lhsParts = splitTopLevelArgs(lhs);
        if (lhsParts.length > 1) {
          const vals = rhsVal instanceof PyTuple ? rhsVal.items : rhsVal;
          lhsParts.forEach((v, k) => setVar(v, vals[k], scopes));
        } else {
          setVar(lhs, rhsVal, scopes);
        }
        idx++;
        continue;
      }

      evalExpr(stmt, scopes, curr.lineNo);
      idx++;
    }
    return idx;
  };

  try {
    execBlock(parsedLines, 0, 0, [{ vars: globalVars, globals: null }]);
    return { ok: true, output: outLines.length > 0 ? outLines.join('\n') : '(Program ran successfully with no output)' };
  } catch (err) {
    return { ok: false, output: `Traceback (Day 9 Sandbox):\n${err.message}` };
  }
}

export default function CertGenAIAgenticDay9({
  activeTab: rawTab = 'd9_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY9_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd9_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day9_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI & Sandbox states
  const [builtinFilter, setBuiltinFilter] = useState('');
  const [activeExerciseId, setActiveExerciseId] = useState(DAY9_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY9_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY9_SANDBOX_EXERCISES[0].defaultInput);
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
    const key = `genai_agentic_ai:genai_agentic_m9:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m9:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m9:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try {
          localStorage.setItem('lms_cert_genai_day9_progress', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m9', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY9_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day9Percent = Math.round((completedCount / DAY9_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const activePreset = DAY9_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY9_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => setSandboxResult(runDay9PythonSimulator(sandboxCode, sandboxInputs));

  const handleResetSandbox = () => {
    setSandboxCode(activePreset.code);
    setSandboxInputs(activePreset.defaultInput);
    setSandboxResult(null);
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentUrl.trim() && !assignmentNotes.trim()) {
      setAssignmentStatus('error:Please enter your Student Grade Management System Python code or paste a link before submitting.');
      return;
    }

    const studentId = session?.studentId || session?._id || session?.id || session?.accessCode || session?.username;
    if (session?.role === 'student' && studentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(studentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'genai_agentic_m9',
            tabId: 'd9_assignment',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 9 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day9_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch {
      // ignore
    }

    markSectionDone('d9_assignment', true);
    setAssignmentStatus('success:Day 9 Assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY9_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY9_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day9_quiz', JSON.stringify({
        score: quizScore,
        total: DAY9_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch {
      // ignore
    }
    markSectionDone('d9_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 9 Completion Bar */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY9_METADATA.module} • Day {DAY9_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 9 Completion: {completedCount} / {DAY9_SECTIONS.length} Sections ({day9Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY9_METADATA.duration} ({DAY9_METADATA.theoryHours} Theory + {DAY9_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day9Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION & OBJECTIVES */}
      {activeTab === 'd9_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Beginner Friendly • {DAY9_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY9_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY9_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY9_METADATA.course} • Day {DAY9_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 9: {DAY9_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              Yesterday in Day 8 you organized customer records using Dictionaries and Strings. Today in Day 9, you learn how to package logic into reusable Python Functions—building blocks that accept inputs, return outputs, manage scope, and power real-world applications and AI Agent tools.
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 8 &rarr; Day 9 Link:</strong> Day 8 = Dictionaries &amp; Strings Data &bull; Day 9 = Modular Functions, Parameters, Return, Scope, Lambda &amp; Built-ins.
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Target} title="Day 9 Learning Objectives" subtitle="By the end of Day 9, you will be able to:" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
              {DAY9_OBJECTIVES.map((obj, idx) => (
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
            <SectionHeading icon={Compass} title="Day 9 Learning Sections (7 Steps)" subtitle="Select any section below or proceed sequentially." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY9_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Explain Python functions, *args, **kwargs, return vs print, and lambda using a simple shop billing example.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d9_intro', 'd9_functions_core')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Functions, Parameters &amp; Return <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: INTRODUCTION, CREATING/CALLING, PARAMETERS & RETURN */}
      {activeTab === 'd9_functions_core' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Zap} title="1. Introduction to Python Functions" subtitle="What functions are, why we need them, advantages, built-in vs user-defined, and syntax." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              {FUNCTION_INTRO_DATA.cards.map((c) => (
                <div key={c.title} style={{ background: '#eff6ff', borderLeft: '4px solid #2563eb', borderRadius: '10px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '4px' }}>{c.title}</strong>
                  <span style={{ fontSize: '0.84rem', color: '#1e293b', lineHeight: 1.55 }}>{c.desc}</span>
                </div>
              ))}
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>Function Syntax Blueprint</strong>
              <CodeBlock title="def & return Syntax" code={FUNCTION_INTRO_DATA.syntaxCode} language="python" />
              <OutputTerminal output={FUNCTION_INTRO_DATA.syntaxOutput} />
              <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.8rem', color: '#334155', lineHeight: 1.55 }}>
                {FUNCTION_INTRO_DATA.syntaxSteps.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Layers} title="2. Creating & Calling Functions" subtitle="def keyword, snake_case naming rules, multiple calls, and no-parameter helper functions." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {CREATING_CALLING_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#6d28d9', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>{item.desc}</p>
                  <CodeBlock title="Function Definition & Calls" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {item.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Code} title="3. Parameters and Arguments" subtitle="Positional, keyword, default values, *args (tuple), and **kwargs (dictionary)." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {PARAMS_ARGS_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#065f46', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>{item.desc}</p>
                  <CodeBlock title="Arguments Example" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {item.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={ArrowRight} title="4. The return Statement & print() vs return" subtitle="Returning single values, multiple unpacked values, using returned results, and None returns." color="#d97706" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              {RETURN_STATEMENT_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{item.title}</strong>
                  <CodeBlock title="Return Demo" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {item.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Aspect</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>print()</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>return</th>
                  </tr>
                </thead>
                <tbody>
                  {PRINT_VS_RETURN_ROWS.map((row) => (
                    <tr key={row.aspect} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 700, color: '#0f172a' }}>{row.aspect}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#475569' }}>{row.printCol}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#065f46', fontWeight: 600 }}>{row.returnCol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d9_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d9_functions_core', 'd9_scope_lambda_builtins')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Scope, Lambda &amp; Built-ins <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: VARIABLE SCOPE, LAMBDA & BUILT-IN FUNCTIONS */}
      {activeTab === 'd9_scope_lambda_builtins' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Sliders} title="5. Variable Scope (Local vs Global & global Keyword)" subtitle="Where variables live, how Python looks up names, and safely modifying global counters." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              {VARIABLE_SCOPE_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>{item.desc}</p>
                  <CodeBlock title="Scope Example" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {item.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>Best Practice:</strong> Avoid overusing <code>global</code> variables. Passing inputs as parameters and returning outputs makes functions predictable, reusable, and bug-free.
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Zap} title="6. Lambda Functions (Single-Line Anonymous Functions)" subtitle="Write quick one-line expressions with lambda arguments: expression." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              {LAMBDA_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#6d28d9', fontSize: '0.92rem' }}>{item.title}</strong>
                  <CodeBlock title="Lambda Demo" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Feature</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Normal Function (def)</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Lambda Function</th>
                  </tr>
                </thead>
                <tbody>
                  {LAMBDA_VS_DEF_ROWS.map((row) => (
                    <tr key={row.feature} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 700, color: '#0f172a' }}>{row.feature}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#334155' }}>{row.defCol}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#6d28d9', fontWeight: 600 }}>{row.lambdaCol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '0.85rem' }}>
              <SectionHeading icon={Code} title="7. Nine Essential Built-in Functions" subtitle="len, type, sum, min, max, round, sorted, range, and enumerate." color="#059669" />
              <div style={{ position: 'relative', minWidth: '215px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter 9 built-in functions..."
                  value={builtinFilter}
                  onChange={(e) => setBuiltinFilter(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.83rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem' }}>
              {BUILTIN_FUNCTIONS_9.filter(b =>
                b.fn.toLowerCase().includes(builtinFilter.toLowerCase()) ||
                b.desc.toLowerCase().includes(builtinFilter.toLowerCase())
              ).map((b) => (
                <div key={b.fn} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.9rem' }}>
                  <strong style={{ color: '#059669', fontFamily: 'monospace', fontSize: '0.94rem' }}>{b.fn}</strong>
                  <p style={{ margin: '0.2rem 0 0.45rem 0', fontSize: '0.82rem', color: '#334155' }}>{b.desc}</p>
                  <CodeBlock title="Built-in Usage" code={b.code} language="python" />
                  <OutputTerminal output={b.out} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d9_functions_core')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Functions &amp; Parameters
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d9_scope_lambda_builtins', 'd9_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Sandbox &amp; 13 Exercises <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: INTERACTIVE SANDBOX & 13 HANDS-ON EXERCISES */}
      {activeTab === 'd9_practice_sandbox' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Code} title="Interactive Python Functions Sandbox" subtitle="Run def, return unpacking, *args, **kwargs, global scope, lambda, and built-in presets directly in browser." color="#2563eb" />
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              {DAY9_SANDBOX_EXERCISES.map((ex) => (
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
                Python Code Editor (Editable):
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
                  onClick={() => handleCopy('d9_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd9_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd9_sandbox' ? 'Copied' : 'Copy for VS Code'}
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
              <SectionHeading icon={Cpu} title="9. Hands-On Exercises (5 Beginner • 5 Intermediate • 3 Challenge)" subtitle="Try solving each function problem in the sandbox or VS Code before viewing hints or solutions." color="#059669" />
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
              {DAY9_EXERCISES.filter(e => exerciseFilter === 'All' || e.level === exerciseFilter).map((ex) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d9_scope_lambda_builtins')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Scope, Lambda &amp; Built-ins
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d9_practice_sandbox', 'd9_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Calculator &amp; Billing Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL PROJECT — CALCULATOR & BILLING SYSTEM */}
      {activeTab === 'd9_project' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Award} title={`8. ${BILLING_CALCULATOR_PROJECT.title}`} subtitle={BILLING_CALCULATOR_PROJECT.subtitle} color="#7c3aed" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '0.4rem' }}>Application Requirements</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {BILLING_CALCULATOR_PROJECT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Session Flow" output={BILLING_CALCULATOR_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Output" output={BILLING_CALCULATOR_PROJECT.expectedOutput} />
            </div>

            <button
              type="button"
              onClick={() => setShowProjectCode(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {showProjectCode ? <EyeOff size={15} /> : <Eye size={15} />}
              {showProjectCode ? 'Hide Project Solution' : 'View Menu-Driven Calculator & Billing Solution'}
            </button>

            {showProjectCode && (
              <div style={{ marginTop: '0.85rem' }}>
                <CodeBlock title="calculator_and_billing_system.py" code={BILLING_CALCULATOR_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Architecture Walkthrough:</strong>
                  <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {BILLING_CALCULATOR_PROJECT.walkthrough.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d9_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Sandbox &amp; Exercises
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d9_project', 'd9_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Day 9 Assignment &amp; Assessment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: DAY 9 ASSIGNMENT & ASSESSMENT */}
      {activeTab === 'd9_assignment' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={PenTool} title={`11. ${DAY9_ASSIGNMENT.title}`} subtitle="Design modular functions for student marks, grades, search, and ranked reports." color="#d97706" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Required Functions &amp; Operations:</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {DAY9_ASSIGNMENT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input Flow" output={DAY9_ASSIGNMENT.sampleInput} />
              <OutputTerminal label="Expected Result" output={DAY9_ASSIGNMENT.expectedOutput} />
            </div>

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 9 Assignment
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to student_grade_manager.py & screenshots"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your Student Grade Management System Python functions or short answers here..."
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
            <SectionHeading icon={HelpCircle} title="10. Knowledge Assessment: 5 Short-Answer & 3 Coding Questions" subtitle="Review parameters, return values, scope, and built-ins before taking the final quiz." color="#7c3aed" />
            <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1.15rem' }}>
              {DAY9_SHORT_ANSWERS.map((item, idx) => {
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
              {DAY9_CODING_QUESTIONS.map((cq) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d9_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Calculator &amp; Billing
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d9_assignment', 'd9_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 10-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 10-MCQ QUIZ & DAY 9 SUMMARY */}
      {activeTab === 'd9_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading icon={CheckCircle} title="10. Knowledge Assessment: 10-MCQ Quiz" subtitle="Answers remain hidden until submitted. Submit to view score, explanations, or retry." color="#2563eb" />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY9_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY9_MCQS.length}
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
                    Review Incorrect Only ({DAY9_MCQS.length - quizScore})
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
              {DAY9_MCQS.map((item, qIdx) => {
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
                {answeredCount < DAY9_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY9_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY9_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY9_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY9_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY9_MCQS.length})
                </button>
              </div>
            )}
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Lightbulb} title="12. Day 9 Summary & Revision Questions" subtitle="Key concepts, important syntax, common mistakes, and revision prompts." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Concepts</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY9_SUMMARY.keyConcepts.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
                  <AlertTriangle size={16} /> Common Mistakes
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY9_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <CodeBlock title="Important Day 9 Functions Syntax" code={DAY9_SUMMARY.importantSyntax} language="python" />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Questions:</strong>
              <ol style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY9_SUMMARY.revisionQuestions.map((rq) => <li key={rq}>{rq}</li>)}
              </ol>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d9_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Assessment
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d9_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d9_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d9_quiz_summary') ? 'Day 9 Completed' : 'Mark Day 9 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
