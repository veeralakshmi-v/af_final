import React, { useState } from 'react';
import {
  CheckCircle, Cpu, Layers, Code, Box, Bot, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target,
  RotateCcw, Send, Play, Eye, EyeOff, Compass, Shield, GitBranch, Zap
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY10_SECTIONS,
  DAY10_METADATA,
  DAY10_OBJECTIVES,
  OOP_INTRO_DATA,
  CLASS_OBJECT_DATA,
  CONSTRUCTOR_DATA,
  METHOD_TYPES_DATA,
  ENCAPSULATION_DATA,
  INHERITANCE_DIAGRAMS,
  INHERITANCE_EXAMPLES,
  POLYMORPHISM_DATA,
  ABSTRACTION_DATA,
  FOUR_PILLARS_TABLE,
  AI_ASSISTANT_PROJECT
} from './day10Data';
import {
  DAY10_SANDBOX_EXERCISES,
  DAY10_EXERCISES,
  DAY10_MCQS,
  DAY10_SHORT_ANSWERS,
  DAY10_CODING_QUESTIONS,
  DAY10_ASSIGNMENT,
  DAY10_SUMMARY
} from './day10PracticeData';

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
  constructor(val) { this.value = val; }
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
class PyClass {
  constructor(name, bases = [], classVars = {}, methods = {}, properties = {}) {
    this.isPyClass = true;
    this.name = name;
    this.bases = bases;
    this.classVars = classVars;
    this.methods = methods;
    this.properties = properties;
  }
}
class PyInstance {
  constructor(pyClass) {
    this.isPyInstance = true;
    this.pyClass = pyClass;
    this.attrs = {};
  }
}
class PySuperProxy {
  constructor(baseClass, instance) {
    this.isSuperProxy = true;
    this.baseClass = baseClass;
    this.instance = instance;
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
    if (ch === '"' || ch === "'") { quote = ch; continue; }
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
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === ')') depth++;
    else if (ch === '(') {
      depth--;
      if (depth === 0) {
        const prefix = expr.slice(0, i).trim();
        let pDepth = 0;
        let pQuote = null;
        let lastDot = -1;
        for (let j = 0; j < prefix.length; j++) {
          const pc = prefix[j];
          if (pQuote) {
            if (pc === pQuote && prefix[j - 1] !== '\\') pQuote = null;
          } else if (pc === '"' || pc === "'") pQuote = pc;
          else if (pc === '(' || pc === '[' || pc === '{') pDepth++;
          else if (pc === ')' || pc === ']' || pc === '}') pDepth--;
          else if (pc === '.' && pDepth === 0) lastDot = j;
        }
        if (lastDot > 0) {
          const objExpr = prefix.slice(0, lastDot).trim();
          const methodName = prefix.slice(lastDot + 1).trim();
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
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0 && i < expr.length - 1) return false;
    }
  }
  return depth === 0;
}

function formatPyValue(val, repr = false) {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (val instanceof PyTuple) return `(${val.items.map(v => formatPyValue(v, true)).join(', ')})`;
  if (val instanceof PyDict) {
    const pairs = Object.entries(val.map).map(([k, v]) => `'${k}': ${formatPyValue(v, true)}`);
    return `{${pairs.join(', ')}}`;
  }
  if (val instanceof PyInstance) return `<${val.pyClass.name} object>`;
  if (Array.isArray(val)) return `[${val.map(v => formatPyValue(v, true)).join(', ')}]`;
  if (typeof val === 'number') return Object.is(val, -0) ? '0' : String(val);
  return repr ? `'${String(val)}'` : String(val);
}

// Browser Python Day 10 OOP Sandbox: supports class, inheritance (single/multilevel/multiple),
// super(), __init__, self, @classmethod, @staticmethod, @property/@setter, private __attr mangling,
// __add__ operator overloading, ABC/@abstractmethod, and Day 8/9 data & function features.
function runDay10PythonSimulator(source, simInputsRaw) {
  const inputsQueue = simInputsRaw ? simInputsRaw.split(',').map(s => s.trim()) : [];
  let inputIdx = 0;
  const globalVars = { ABC: new PyClass('ABC', [], {}, {}, {}) };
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

  const getVar = (name, scopes, lineNo) => {
    for (let s = scopes.length - 1; s >= 0; s--) {
      if (name in scopes[s].vars) return scopes[s].vars[name];
    }
    throw new Error(`NameError on line ${lineNo}: name '${name}' is not defined`);
  };

  const setVar = (name, val, scopes) => {
    const currScope = scopes[scopes.length - 1];
    if (currScope.globals && currScope.globals.has(name)) scopes[0].vars[name] = val;
    else currScope.vars[name] = val;
  };

  const mangleName = (attr, classCtx) => {
    if (attr.startsWith('__') && !attr.endsWith('__') && classCtx) {
      return `_${classCtx.name}${attr}`;
    }
    return attr;
  };

  const lookupMethodOnClass = (pyClass, methodName) => {
    if (methodName in pyClass.methods) return { fn: pyClass.methods[methodName], owner: pyClass };
    for (const base of pyClass.bases) {
      const found = lookupMethodOnClass(base, methodName);
      if (found) return found;
    }
    return null;
  };

  const lookupPropOnClass = (pyClass, propName) => {
    if (propName in pyClass.properties) return pyClass.properties[propName];
    for (const base of pyClass.bases) {
      const found = lookupPropOnClass(base, propName);
      if (found) return found;
    }
    return null;
  };

  const lookupClassVar = (pyClass, attrName) => {
    if (attrName in pyClass.classVars) return { found: true, value: pyClass.classVars[attrName], owner: pyClass };
    for (const base of pyClass.bases) {
      const res = lookupClassVar(base, attrName);
      if (res.found) return res;
    }
    return { found: false };
  };

  const collectAbstractMethods = (pyClass) => {
    const needed = new Set();
    const walk = (cls) => {
      for (const base of cls.bases) walk(base);
      for (const [mName, mDef] of Object.entries(cls.methods)) {
        if (mDef.isAbstract) needed.add(mName);
        else needed.delete(mName);
      }
    };
    walk(pyClass);
    return Array.from(needed);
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

  const splitRawArgsNamed = (rawArgList, scopes, lineNo, activeClass) => {
    const posVals = [];
    const kwVals = {};
    for (const rawArg of rawArgList) {
      let eq = -1;
      let q = null;
      let depth = 0;
      for (let i = 0; i < rawArg.length; i++) {
        const ch = rawArg[i];
        if (q) { if (ch === q && rawArg[i - 1] !== '\\') q = null; }
        else if (ch === '"' || ch === "'") q = ch;
        else if (ch === '(' || ch === '[' || ch === '{') depth++;
        else if (ch === ')' || ch === ']' || ch === '}') depth--;
        else if (ch === '=' && depth === 0 && rawArg[i + 1] !== '=' && !'!<>=+-*/%'.includes(rawArg[i - 1])) { eq = i; break; }
      }
      if (eq > 0) kwVals[rawArg.slice(0, eq).trim()] = evalExpr(rawArg.slice(eq + 1), scopes, lineNo, activeClass);
      else posVals.push(evalExpr(rawArg, scopes, lineNo, activeClass));
    }
    return { posVals, kwVals };
  };

  const invokeCallable = (callable, rawArgList, scopes, lineNo, activeClass, boundPrefixVals = [], evaledArgs = null) => {
    if (scopes.length > 35) throw new Error(`RecursionError on line ${lineNo}: maximum call depth exceeded`);
    const parsedArgs = evaledArgs || splitRawArgsNamed(rawArgList, scopes, lineNo, activeClass);
    const posVals = [...boundPrefixVals, ...parsedArgs.posVals];
    const kwVals = { ...parsedArgs.kwVals };

    const fnScope = { vars: {}, globals: new Set() };
    let posCursor = 0;
    let extraArgsName = null;
    let extraKwName = null;

    for (const p of callable.params) {
      if (p.kind === 'args') extraArgsName = p.name;
      else if (p.kind === 'kwargs') extraKwName = p.name;
      else if (posCursor < posVals.length) fnScope.vars[p.name] = posVals[posCursor++];
      else if (p.name in kwVals) { fnScope.vars[p.name] = kwVals[p.name]; delete kwVals[p.name]; }
      else if (p.hasDefault) fnScope.vars[p.name] = evalExpr(p.defaultExpr, scopes, lineNo, activeClass);
      else throw new Error(`TypeError on line ${lineNo}: ${callable.name}() missing argument '${p.name}'`);
    }

    if (extraArgsName) fnScope.vars[extraArgsName] = new PyTuple(posVals.slice(posCursor));
    if (extraKwName) fnScope.vars[extraKwName] = new PyDict(Object.entries(kwVals));

    const nextScopes = [...scopes, fnScope];
    const fnClassCtx = callable.ownerClass || activeClass || null;
    if (callable.isLambda) return evalExpr(callable.bodyExpr, nextScopes, lineNo, fnClassCtx);
    try {
      execBlock(callable.bodyLines, 0, callable.bodyIndent, nextScopes, fnClassCtx);
      return null;
    } catch (sig) {
      if (sig instanceof ReturnSignal) return sig.value;
      throw sig;
    }
  };

  const getAttrOnObj = (obj, rawAttr, scopes, lineNo, activeClass) => {
    if (obj instanceof PyInstance) {
      const prop = lookupPropOnClass(obj.pyClass, rawAttr);
      if (prop && prop.getter) {
        return invokeCallable(prop.getter, [], scopes, lineNo, activeClass, [obj], { posVals: [], kwVals: {} });
      }
      const key = mangleName(rawAttr, activeClass);
      if (key in obj.attrs) return obj.attrs[key];
      const clsVar = lookupClassVar(obj.pyClass, rawAttr);
      if (clsVar.found) return clsVar.value;
      throw new Error(`AttributeError on line ${lineNo}: '${obj.pyClass.name}' object has no attribute '${rawAttr}'`);
    }
    if (obj instanceof PyClass) {
      const clsVar = lookupClassVar(obj, rawAttr);
      if (clsVar.found) return clsVar.value;
      throw new Error(`AttributeError on line ${lineNo}: type object '${obj.name}' has no attribute '${rawAttr}'`);
    }
    throw new Error(`AttributeError on line ${lineNo}: cannot read '${rawAttr}'`);
  };

  const setAttrOnObj = (obj, rawAttr, val, scopes, lineNo, activeClass) => {
    if (obj instanceof PyInstance) {
      const prop = lookupPropOnClass(obj.pyClass, rawAttr);
      if (prop && prop.setter) {
        invokeCallable(prop.setter, [], scopes, lineNo, activeClass, [obj, val], { posVals: [], kwVals: {} });
        return;
      }
      obj.attrs[mangleName(rawAttr, activeClass)] = val;
      return;
    }
    if (obj instanceof PyClass) {
      obj.classVars[rawAttr] = val;
      return;
    }
    throw new Error(`AttributeError on line ${lineNo}: cannot assign '${rawAttr}'`);
  };

  const evalExpr = (rawExpr, scopes, lineNo, activeClass = null) => {
    const expr = rawExpr.trim();
    if (!expr) throw new Error(`SyntaxError on line ${lineNo}: invalid syntax`);

    if (expr.startsWith('lambda ')) {
      const colonIdx = expr.indexOf(':');
      return { isCallable: true, isLambda: true, name: '<lambda>', params: parseParamList(expr.slice(7, colonIdx)), bodyExpr: expr.slice(colonIdx + 1).trim() };
    }

    const orHit = findTopLevelToken(expr, ['or'], false);
    if (orHit) { const l = evalExpr(expr.slice(0, orHit.idx), scopes, lineNo, activeClass); return l ? l : evalExpr(expr.slice(orHit.idx + 2), scopes, lineNo, activeClass); }

    const andHit = findTopLevelToken(expr, ['and'], false);
    if (andHit) { const l = evalExpr(expr.slice(0, andHit.idx), scopes, lineNo, activeClass); return !l ? l : evalExpr(expr.slice(andHit.idx + 3), scopes, lineNo, activeClass); }

    if (expr.startsWith('not ') || expr.startsWith('not(')) return !evalExpr(expr.slice(3), scopes, lineNo, activeClass);

    const cmpHit = findTopLevelToken(expr, ['not in', 'is not', '==', '!=', '>=', '<=', '>', '<', 'in', 'is'], false);
    if (cmpHit) {
      const l = evalExpr(expr.slice(0, cmpHit.idx), scopes, lineNo, activeClass);
      const r = evalExpr(expr.slice(cmpHit.idx + cmpHit.op.length), scopes, lineNo, activeClass);
      switch (cmpHit.op) {
        case '==': return l === r;
        case '!=': return l !== r;
        case '>': return l > r;
        case '<': return l < r;
        case '>=': return l >= r;
        case '<=': return l <= r;
        case 'in': return typeof r === 'string' ? r.includes(String(l)) : Array.isArray(r) ? r.includes(l) : false;
        case 'not in': return typeof r === 'string' ? !r.includes(String(l)) : Array.isArray(r) ? !r.includes(l) : true;
        case 'is': return l === r;
        case 'is not': return l !== r;
        default: break;
      }
    }

    const addHit = findTopLevelToken(expr, ['+', '-'], true);
    if (addHit) {
      const l = evalExpr(expr.slice(0, addHit.idx), scopes, lineNo, activeClass);
      const r = evalExpr(expr.slice(addHit.idx + 1), scopes, lineNo, activeClass);
      if (addHit.op === '+') {
        if (l instanceof PyInstance) {
          const dunder = lookupMethodOnClass(l.pyClass, '__add__');
          if (dunder) return invokeCallable(dunder.fn, [], scopes, lineNo, dunder.owner, [l, r], { posVals: [], kwVals: {} });
        }
        if (typeof l === 'string' && typeof r === 'string') return l + r;
        if (typeof l === 'number' && typeof r === 'number') return l + r;
        throw new Error(`TypeError on line ${lineNo}: unsupported operand type(s) for +`);
      }
      if (typeof l === 'number' && typeof r === 'number') return l - r;
      throw new Error(`TypeError on line ${lineNo}: unsupported operand type(s) for -`);
    }

    const mulHit = findTopLevelToken(expr, ['//', '*', '/', '%'], true);
    if (mulHit) {
      const l = evalExpr(expr.slice(0, mulHit.idx), scopes, lineNo, activeClass);
      const r = evalExpr(expr.slice(mulHit.idx + mulHit.op.length), scopes, lineNo, activeClass);
      if (mulHit.op === '*') {
        if (typeof l === 'string' && typeof r === 'number') return l.repeat(Math.max(0, r));
        if (typeof l === 'number' && typeof r === 'number') return l * r;
      }
      if (r === 0) throw new Error(`ZeroDivisionError on line ${lineNo}: division by zero`);
      if (mulHit.op === '/') return l / r;
      if (mulHit.op === '//') return Math.floor(l / r);
      return ((l % r) + r) % r;
    }

    if (isWrappedEntirely(expr, '(', ')')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return new PyTuple([]);
      const items = splitTopLevelArgs(inner);
      if (items.length > 1) return new PyTuple(items.map(it => evalExpr(it, scopes, lineNo, activeClass)));
      return evalExpr(items[0], scopes, lineNo, activeClass);
    }

    if (isWrappedEntirely(expr, '[', ']')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevelArgs(inner).map(it => evalExpr(it, scopes, lineNo, activeClass));
    }

    if ((expr.startsWith('"') && expr.endsWith('"') && expr.length >= 2) || (expr.startsWith("'") && expr.endsWith("'") && expr.length >= 2)) {
      return expr.slice(1, -1);
    }
    if (((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) && expr.length >= 3) {
      return expr.slice(2, -1).replace(/\{([^}]+)\}/g, (_, sub) => formatPyValue(evalExpr(sub, scopes, lineNo, activeClass)));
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
      const obj = evalExpr(objExpr, scopes, lineNo, activeClass);
      const rawArgs = argsStr.trim() ? splitTopLevelArgs(argsStr) : [];

      if (obj instanceof PySuperProxy) {
        const hit = lookupMethodOnClass(obj.baseClass, methodName);
        if (!hit) throw new Error(`AttributeError on line ${lineNo}: super has no attribute '${methodName}'`);
        return invokeCallable(hit.fn, rawArgs, scopes, lineNo, hit.owner, [obj.instance]);
      }

      if (obj instanceof PyInstance) {
        const hit = lookupMethodOnClass(obj.pyClass, methodName);
        if (!hit) throw new Error(`AttributeError on line ${lineNo}: '${obj.pyClass.name}' has no method '${methodName}'`);
        const prefix = hit.fn.decorator === 'staticmethod' ? [] : hit.fn.decorator === 'classmethod' ? [obj.pyClass] : [obj];
        return invokeCallable(hit.fn, rawArgs, scopes, lineNo, hit.owner, prefix);
      }

      if (obj instanceof PyClass) {
        const hit = lookupMethodOnClass(obj, methodName);
        if (!hit) throw new Error(`AttributeError on line ${lineNo}: '${obj.name}' has no method '${methodName}'`);
        const prefix = hit.fn.decorator === 'staticmethod' ? [] : [obj];
        return invokeCallable(hit.fn, rawArgs, scopes, lineNo, hit.owner, prefix);
      }

      const evalArgs = rawArgs.map(a => evalExpr(a, scopes, lineNo, activeClass));
      if (Array.isArray(obj)) {
        if (methodName === 'append') { obj.push(evalArgs[0]); return null; }
        if (methodName === 'pop') return evalArgs.length ? obj.splice(evalArgs[0], 1)[0] : obj.pop();
      }
      if (typeof obj === 'string') {
        if (methodName === 'strip') return obj.trim();
        if (methodName === 'lower') return obj.toLowerCase();
        if (methodName === 'upper') return obj.toUpperCase();
        if (methodName === 'split') return evalArgs.length ? obj.split(String(evalArgs[0])) : obj.trim().split(/\s+/);
      }
      throw new Error(`AttributeError on line ${lineNo}: object has no method '${methodName}'`);
    }

    // Function / Constructor Calls
    const callHit = findCallMatch(expr);
    if (callHit) {
      const { fnName, argsStr } = callHit;
      const rawArgs = argsStr.trim() ? splitTopLevelArgs(argsStr) : [];

      if (fnName === 'print') {
        outLines.push(rawArgs.map(a => formatPyValue(evalExpr(a, scopes, lineNo, activeClass))).join(' '));
        return null;
      }
      if (fnName === 'input') {
        const promptText = rawArgs[0] ? String(evalExpr(rawArgs[0], scopes, lineNo, activeClass)) : '';
        const provided = inputsQueue[inputIdx] !== undefined ? inputsQueue[inputIdx] : 'Hello OOP';
        inputIdx++;
        if (promptText) outLines.push(`${promptText}${provided}`);
        return String(provided);
      }
      if (fnName === 'super') {
        const selfObj = getVar('self', scopes, lineNo);
        const baseCls = activeClass && activeClass.bases[0] ? activeClass.bases[0] : selfObj.pyClass.bases[0];
        return new PySuperProxy(baseCls, selfObj);
      }

      const evalArgs = rawArgs.map(a => evalExpr(a, scopes, lineNo, activeClass));
      if (fnName === 'len') return evalArgs[0]?.length ?? 0;
      if (fnName === 'str') return formatPyValue(evalArgs[0]);
      if (fnName === 'int') return parseInt(String(evalArgs[0]), 10);
      if (fnName === 'float') return parseFloat(String(evalArgs[0]));
      if (fnName === 'round') { const f = 10 ** (evalArgs[1] ?? 0); return Math.round(evalArgs[0] * f) / f; }

      const target = getVar(fnName, scopes, lineNo);
      if (target instanceof PyClass) {
        const unimplemented = collectAbstractMethods(target);
        if (unimplemented.length > 0) {
          throw new Error(`TypeError on line ${lineNo}: Can't instantiate abstract class ${target.name} without implementing abstract method(s): ${unimplemented.join(', ')}`);
        }
        const inst = new PyInstance(target);
        const initHit = lookupMethodOnClass(target, '__init__');
        if (initHit) {
          invokeCallable(initHit.fn, rawArgs, scopes, lineNo, initHit.owner, [inst], { posVals: evalArgs, kwVals: {} });
        }
        return inst;
      }
      if (target && target.isCallable) {
        return invokeCallable(target, rawArgs, scopes, lineNo, activeClass, [], { posVals: evalArgs, kwVals: {} });
      }
      throw new Error(`TypeError on line ${lineNo}: '${fnName}' is not callable`);
    }

    // Dotted Attribute Read: obj.attr
    const dotMatch = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)$/);
    if (dotMatch) {
      const obj = getVar(dotMatch[1], scopes, lineNo);
      return getAttrOnObj(obj, dotMatch[2], scopes, lineNo, activeClass);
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

  const execClassBody = (linesArr, startIdx, endIdx, pyClass) => {
    let idx = startIdx;
    let pendingDecorator = null;
    while (idx < endIdx) {
      const curr = linesArr[idx];
      const stmt = curr.text;

      if (stmt.startsWith('@')) {
        pendingDecorator = stmt.slice(1).trim();
        idx++;
        continue;
      }

      if (stmt.startsWith('def ')) {
        const defMatch = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
        if (!defMatch) throw new Error(`SyntaxError on line ${curr.lineNo}: invalid method definition`);
        const [, mName, paramsStr] = defMatch;
        const { bodyIndent, endIdx: mEnd } = findChildSpan(linesArr, idx + 1, curr.indent, curr.lineNo);
        const fnObj = {
          isCallable: true,
          isLambda: false,
          name: mName,
          ownerClass: pyClass,
          decorator: pendingDecorator,
          isAbstract: pendingDecorator === 'abstractmethod',
          params: parseParamList(paramsStr),
          bodyLines: linesArr.slice(idx + 1, mEnd),
          bodyIndent
        };
        if (pendingDecorator === 'property') {
          pyClass.properties[mName] = pyClass.properties[mName] || {};
          pyClass.properties[mName].getter = fnObj;
        } else if (pendingDecorator && pendingDecorator.endsWith('.setter')) {
          const propName = pendingDecorator.replace('.setter', '');
          pyClass.properties[propName] = pyClass.properties[propName] || {};
          pyClass.properties[propName].setter = fnObj;
        } else {
          pyClass.methods[mName] = fnObj;
        }
        pendingDecorator = null;
        idx = mEnd;
        continue;
      }

      const eq = stmt.indexOf('=');
      if (eq > 0 && stmt[eq + 1] !== '=') {
        const attrName = stmt.slice(0, eq).trim();
        pyClass.classVars[attrName] = evalExpr(stmt.slice(eq + 1), [{ vars: globalVars, globals: null }], curr.lineNo, pyClass);
      }
      pendingDecorator = null;
      idx++;
    }
  };

  const execBlock = (linesArr, startIdx, expectedIndent, scopes, activeClass = null) => {
    let idx = startIdx;
    while (idx < linesArr.length) {
      const curr = linesArr[idx];
      if (curr.indent < expectedIndent) return idx;
      if (curr.indent > expectedIndent) throw new Error(`IndentationError on line ${curr.lineNo}: unexpected indent`);
      tickStep(curr.lineNo);
      const stmt = curr.text;

      if (stmt.startsWith('from abc import ') || stmt === 'pass') { idx++; continue; }
      if (stmt === 'break') throw new BreakSignal();
      if (stmt === 'continue') throw new ContinueSignal();

      if (stmt === 'return' || stmt.startsWith('return ')) {
        const rest = stmt.slice(6).trim();
        if (!rest) throw new ReturnSignal(null);
        throw new ReturnSignal(evalExpr(rest, scopes, curr.lineNo, activeClass));
      }

      // class Name[(Bases)]:
      if (stmt.startsWith('class ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const clsMatch = stmt.slice(6, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)(?:\(([^)]*)\))?$/);
        if (!clsMatch) throw new Error(`SyntaxError on line ${curr.lineNo}: invalid class definition`);
        const [, clsName, basesStr] = clsMatch;
        const bases = basesStr ? splitTopLevelArgs(basesStr).map(b => getVar(b.trim(), scopes, curr.lineNo)) : [];
        const { endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, curr.lineNo);
        const pyClass = new PyClass(clsName, bases, {}, {}, {});
        setVar(clsName, pyClass, scopes);
        execClassBody(linesArr, idx + 1, endIdx, pyClass);
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('def ')) {
        const defMatch = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
        const [, fnName, paramsStr] = defMatch;
        const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, curr.lineNo);
        setVar(fnName, {
          isCallable: true, isLambda: false, name: fnName, params: parseParamList(paramsStr),
          bodyLines: linesArr.slice(idx + 1, endIdx), bodyIndent
        }, scopes);
        idx = endIdx;
        continue;
      }

      if (stmt.startsWith('for ')) {
        const forMatch = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([\s\S]+)$/);
        const items = evalExpr(forMatch[2], scopes, curr.lineNo, activeClass);
        const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, curr.lineNo);
        for (const item of items) {
          setVar(forMatch[1], item, scopes);
          try { execBlock(linesArr, idx + 1, bodyIndent, scopes, activeClass); }
          catch (sig) { if (sig instanceof BreakSignal) break; if (sig instanceof ContinueSignal) continue; throw sig; }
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
          let take = false;
          if (!handled) take = isElse ? true : Boolean(evalExpr(isIf ? bText.slice(3, -1) : bText.slice(5, -1), scopes, branch.lineNo, activeClass));
          const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, branch.lineNo);
          if (take) { handled = true; execBlock(linesArr, idx + 1, bodyIndent, scopes, activeClass); }
          idx = endIdx;
          if (isElse) break;
        }
        continue;
      }

      // Dotted augmented assignment: obj.attr += rhs
      const dotAug = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=)\s*([\s\S]+)$/);
      if (dotAug) {
        const obj = getVar(dotAug[1], scopes, curr.lineNo);
        const prev = getAttrOnObj(obj, dotAug[2], scopes, curr.lineNo, activeClass);
        const rVal = evalExpr(dotAug[4], scopes, curr.lineNo, activeClass);
        const nextVal = dotAug[3] === '+=' ? prev + rVal : dotAug[3] === '-=' ? prev - rVal : prev * rVal;
        setAttrOnObj(obj, dotAug[2], nextVal, scopes, curr.lineNo, activeClass);
        idx++;
        continue;
      }

      // Dotted assignment: obj.attr = rhs
      const dotAssign = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/);
      if (dotAssign) {
        const obj = getVar(dotAssign[1], scopes, curr.lineNo);
        const rVal = evalExpr(dotAssign[3], scopes, curr.lineNo, activeClass);
        setAttrOnObj(obj, dotAssign[2], rVal, scopes, curr.lineNo, activeClass);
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
        setVar(stmt.slice(0, eqIdx).trim(), evalExpr(stmt.slice(eqIdx + 1), scopes, curr.lineNo, activeClass), scopes);
        idx++;
        continue;
      }

      evalExpr(stmt, scopes, curr.lineNo, activeClass);
      idx++;
    }
    return idx;
  };

  try {
    execBlock(parsedLines, 0, 0, [{ vars: globalVars, globals: null }], null);
    return { ok: true, output: outLines.length > 0 ? outLines.join('\n') : '(Program ran successfully with no output)' };
  } catch (err) {
    return { ok: false, output: `Traceback (Day 10 OOP Sandbox):\n${err.message}` };
  }
}

export default function CertGenAIAgenticDay10({
  activeTab: rawTab = 'd10_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY10_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd10_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day10_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI & Sandbox states
  const [activeExerciseId, setActiveExerciseId] = useState(DAY10_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY10_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY10_SANDBOX_EXERCISES[0].defaultInput);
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
    const key = `genai_agentic_ai:genai_agentic_m10:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m10:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m10:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try { localStorage.setItem('lms_cert_genai_day10_progress', JSON.stringify(next)); } catch { /* ignore */ }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m10', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY10_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day10Percent = Math.round((completedCount / DAY10_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch { /* ignore */ }
  };

  const activePreset = DAY10_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY10_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => setSandboxResult(runDay10PythonSimulator(sandboxCode, sandboxInputs));

  const handleResetSandbox = () => {
    setSandboxCode(activePreset.code);
    setSandboxInputs(activePreset.defaultInput);
    setSandboxResult(null);
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentUrl.trim() && !assignmentNotes.trim()) {
      setAssignmentStatus('error:Please enter your Employee Management System OOP code or paste a link before submitting.');
      return;
    }

    const studentId = session?.studentId || session?._id || session?.id || session?.accessCode || session?.username;
    if (session?.role === 'student' && studentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(studentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'genai_agentic_m10',
            tabId: 'd10_assignment',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 10 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day10_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch { /* ignore */ }

    markSectionDone('d10_assignment', true);
    setAssignmentStatus('success:Day 10 Assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY10_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY10_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day10_quiz', JSON.stringify({
        score: quizScore,
        total: DAY10_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch { /* ignore */ }
    markSectionDone('d10_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 10 Completion Bar */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY10_METADATA.module} • Day {DAY10_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 10 Completion: {completedCount} / {DAY10_SECTIONS.length} Sections ({day10Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY10_METADATA.duration} ({DAY10_METADATA.theoryHours} Theory + {DAY10_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day10Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION & OBJECTIVES */}
      {activeTab === 'd10_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                OOP Foundations • {DAY10_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY10_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY10_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY10_METADATA.course} • Day {DAY10_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 10: {DAY10_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              Yesterday in Day 9 you packaged code into modular functions. Today in Day 10, you take the next leap into Object-Oriented Programming (OOP)—combining data and methods inside Classes and Objects, mastering the Four Pillars (Encapsulation, Inheritance, Polymorphism, Abstraction), and building your own rule-based AI Assistant hierarchy.
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 9 &rarr; Day 10 Link:</strong> Day 9 = Standalone Functions &bull; Day 10 = Classes, Objects, Methods &amp; The 4 Pillars of OOP.
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Box} title="1. Introduction to Object-Oriented Programming" subtitle="Procedural vs OOP, advantages, real-world analogies, and how AI frameworks use OOP." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              {OOP_INTRO_DATA.cards.map((c) => (
                <div key={c.title} style={{ background: '#eff6ff', borderLeft: '4px solid #2563eb', borderRadius: '10px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '4px' }}>{c.title}</strong>
                  <span style={{ fontSize: '0.84rem', color: '#1e293b', lineHeight: 1.55 }}>{c.desc}</span>
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Aspect</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Procedural Programming</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Object-Oriented Programming (OOP)</th>
                  </tr>
                </thead>
                <tbody>
                  {OOP_INTRO_DATA.proceduralVsOop.map((row) => (
                    <tr key={row.aspect} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 700, color: '#0f172a' }}>{row.aspect}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#475569' }}>{row.proc}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#1d4ed8', fontWeight: 600 }}>{row.oop}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Target} title="Day 10 Learning Objectives" subtitle="By the end of Day 10, you will be able to:" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
              {DAY10_OBJECTIVES.map((obj, idx) => (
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
            <SectionHeading icon={Compass} title="Day 10 Learning Sections (7 Steps)" subtitle="Select any section below or proceed sequentially." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY10_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Explain Python OOP classes, __init__, self, and the 4 OOP pillars using a simple AI Assistant example.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d10_intro', 'd10_classes_methods')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Classes, Objects &amp; Methods <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: CLASSES, OBJECTS, CONSTRUCTORS & TYPES OF METHODS */}
      {activeTab === 'd10_classes_methods' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Box} title="2. Classes and Objects (Blueprint vs Instance)" subtitle="Defining classes, instantiating multiple objects, and accessing attributes & methods." />

            {/* Visual Class -> Objects Diagram */}
            <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1d4ed8', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                Visual Diagram: 1 Class Blueprint &rarr; Multiple Independent Objects
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ flex: '1 1 240px', background: '#1e3a8a', color: '#ffffff', borderRadius: '10px', padding: '0.85rem 1rem' }}>
                  <strong style={{ display: 'block', fontSize: '0.92rem' }}>{CLASS_OBJECT_DATA.diagram.classTitle}</strong>
                  <div style={{ fontSize: '0.79rem', color: '#bfdbfe', marginTop: '4px', fontFamily: 'monospace' }}>{CLASS_OBJECT_DATA.diagram.classAttrs}</div>
                  <div style={{ fontSize: '0.79rem', color: '#93c5fd', fontFamily: 'monospace' }}>{CLASS_OBJECT_DATA.diagram.classMethods}</div>
                </div>
                <ArrowRight size={20} color="#2563eb" />
                <div style={{ flex: '2 1 320px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.65rem' }}>
                  {CLASS_OBJECT_DATA.diagram.objects.map((o) => (
                    <div key={o.title} style={{ background: '#ffffff', border: '1.5px solid #2563eb', borderRadius: '10px', padding: '0.75rem' }}>
                      <strong style={{ color: '#0f172a', fontSize: '0.86rem', display: 'block' }}>{o.title}</strong>
                      <span style={{ fontSize: '0.78rem', color: '#475569', fontFamily: 'monospace' }}>{o.vals}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {CLASS_OBJECT_DATA.examples.map((ex) => (
                <div key={ex.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{ex.title}</strong>
                  <CodeBlock title="Class & Object Example" code={ex.code} language="python" />
                  <OutputTerminal output={ex.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {ex.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Zap} title="3. Constructors: __init__() & self Keyword" subtitle="Automatic object initialization with parameters and independent instance state." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {CONSTRUCTOR_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#6d28d9', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>{item.desc}</p>
                  <CodeBlock title="Constructor Example" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {item.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Layers} title="4. Types of Methods & Variables" subtitle="Instance methods, @classmethod, @staticmethod, class variables vs instance variables." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {METHOD_TYPES_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#065f46', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>{item.desc}</p>
                  <CodeBlock title="Methods & Class Variables" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d10_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d10_classes_methods', 'd10_four_pillars')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Four Pillars of OOP <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: ENCAPSULATION, INHERITANCE, POLYMORPHISM, ABSTRACTION & 4 PILLARS */}
      {activeTab === 'd10_four_pillars' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Shield} title="5. Encapsulation (Public, _Protected, __Private, Name Mangling & @property)" subtitle="Protect sensitive internal attributes and enforce validation rules via getters, setters, and @property." color="#2563eb" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {ENCAPSULATION_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#334155', lineHeight: 1.5 }}>{item.desc}</p>
                  <CodeBlock title="Encapsulation Demo" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                  <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {item.steps.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={GitBranch} title="6. Inheritance (Single, Multilevel, Multiple, Hierarchical & super())" subtitle="Child classes reuse and extend parent attributes and methods cleanly." color="#7c3aed" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
              {INHERITANCE_DIAGRAMS.map((d) => (
                <div key={d.name} style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#6b21a8', fontSize: '0.84rem', display: 'block', marginBottom: '0.45rem' }}>{d.name}</strong>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {d.chain.map((step, i) => (
                      <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: 700, color: '#0f172a' }}>
                        <span style={{ background: '#7c3aed', color: '#ffffff', width: '18px', height: '18px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.68rem' }}>{i + 1}</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {INHERITANCE_EXAMPLES.map((ex) => (
                <div key={ex.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{ex.title}</strong>
                  <CodeBlock title="Inheritance" code={ex.code} language="python" />
                  <OutputTerminal output={ex.output} />
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Layers} title="7. Polymorphism (Method Overriding, Duck Typing & Operator Overloading)" subtitle="One common interface acting intelligently across different object classes." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {POLYMORPHISM_DATA.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#065f46', fontSize: '0.91rem' }}>{item.title}</strong>
                  <CodeBlock title="Polymorphism" code={item.code} language="python" />
                  <OutputTerminal output={item.output} />
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Code} title="8. Abstraction (ABC Module & @abstractmethod) & 9. Four Pillars Summary" subtitle="Enforce standard method contracts across subclasses while hiding internal details." color="#d97706" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem', marginBottom: '1rem' }}>
              <CodeBlock title="ABC & @abstractmethod Example" code={ABSTRACTION_DATA.code} language="python" />
              <OutputTerminal output={ABSTRACTION_DATA.output} />
              <ul style={{ margin: '0.55rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.8rem', color: '#334155', lineHeight: 1.55 }}>
                {ABSTRACTION_DATA.steps.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#0f172a' }}>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Pillar</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Core Idea</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Real-World Example</th>
                    <th style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid #e2e8f0' }}>Python Syntax</th>
                  </tr>
                </thead>
                <tbody>
                  {FOUR_PILLARS_TABLE.map((row) => (
                    <tr key={row.pillar} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 800, color: '#1d4ed8' }}>{row.pillar}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#334155' }}>{row.meaning}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#475569' }}>{row.realWorld}</td>
                      <td style={{ padding: '0.65rem 0.9rem', fontFamily: 'monospace', fontSize: '0.78rem', color: '#065f46' }}>{row.keyword}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d10_classes_methods')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Classes &amp; Methods
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d10_four_pillars', 'd10_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: OOP Sandbox &amp; 13 Exercises <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: INTERACTIVE OOP SANDBOX & 13 HANDS-ON EXERCISES */}
      {activeTab === 'd10_practice_sandbox' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Code} title="Interactive Python OOP Sandbox" subtitle="Execute classes, objects, inheritance, super(), @property, @classmethod, @staticmethod & __add__ live in browser." color="#2563eb" />
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              {DAY10_SANDBOX_EXERCISES.map((ex) => (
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
                Python OOP Code Editor (Editable):
              </label>
              <textarea
                rows={12}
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
                  <Play size={15} /> Run OOP Code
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
                  onClick={() => handleCopy('d10_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd10_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd10_sandbox' ? 'Copied' : 'Copy for VS Code'}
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
              <SectionHeading icon={Cpu} title="11. Hands-On Exercises (5 Beginner • 5 Intermediate • 3 Challenge)" subtitle="Practice writing classes, inheritance, @property, and abstract contracts before revealing solutions." color="#059669" />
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
              {DAY10_EXERCISES.filter(e => exerciseFilter === 'All' || e.level === exerciseFilter).map((ex) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d10_four_pillars')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Four Pillars of OOP
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d10_practice_sandbox', 'd10_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: AI Assistant Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL PROJECT — RULE-BASED AI ASSISTANT CLASS */}
      {activeTab === 'd10_project' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={Bot} title={`10. ${AI_ASSISTANT_PROJECT.title}`} subtitle={AI_ASSISTANT_PROJECT.subtitle} color="#7c3aed" />

            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>Simulation Note:</strong> This rule-based Python AI Assistant requires zero external AI APIs or API keys—it demonstrates how real AI agents are architected with base classes, inheritance, conversation memory lists, and polymorphic response methods.
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginTop: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.92rem', display: 'block', marginBottom: '0.4rem' }}>OOP Project Requirements</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {AI_ASSISTANT_PROJECT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Menu Session" output={AI_ASSISTANT_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Output" output={AI_ASSISTANT_PROJECT.expectedOutput} />
            </div>

            <button
              type="button"
              onClick={() => setShowProjectCode(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {showProjectCode ? <EyeOff size={15} /> : <Eye size={15} />}
              {showProjectCode ? 'Hide Project Solution' : 'View AI Assistant OOP Reference Code'}
            </button>

            {showProjectCode && (
              <div style={{ marginTop: '0.85rem' }}>
                <CodeBlock title="ai_assistant_oop.py" code={AI_ASSISTANT_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Architecture Walkthrough:</strong>
                  <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {AI_ASSISTANT_PROJECT.walkthrough.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d10_practice_sandbox')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Sandbox &amp; Exercises
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d10_project', 'd10_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Day 10 Assignment &amp; Assessment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: DAY 10 ASSIGNMENT & KNOWLEDGE ASSESSMENT */}
      {activeTab === 'd10_assignment' && (
        <div>
          <div style={BOX_STYLE}>
            <SectionHeading icon={PenTool} title={`13. ${DAY10_ASSIGNMENT.title}`} subtitle="Apply all four OOP pillars in an Employee Management System (Employee -> Developer & Trainer)." color="#d97706" />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>OOP Requirements Checklist:</strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
                {DAY10_ASSIGNMENT.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input Objects" output={DAY10_ASSIGNMENT.sampleInput} />
              <OutputTerminal label="Expected Output" output={DAY10_ASSIGNMENT.expectedOutput} />
            </div>

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 10 Assignment
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to employee_oop.py & screenshots"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your Employee, Developer & Trainer Python OOP classes here..."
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
            <SectionHeading icon={HelpCircle} title="12. Knowledge Assessment: 5 Short-Answer & 3 Coding Questions" subtitle="Review OOP definitions and coding solutions before taking the final 10-MCQ quiz." color="#7c3aed" />
            <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1.15rem' }}>
              {DAY10_SHORT_ANSWERS.map((item, idx) => {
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
              {DAY10_CODING_QUESTIONS.map((cq) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d10_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: AI Assistant Project
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d10_assignment', 'd10_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 10-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 10-MCQ QUIZ & DAY 10 SUMMARY */}
      {activeTab === 'd10_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading icon={CheckCircle} title="12. Knowledge Assessment: 10-MCQ Quiz" subtitle="Answers remain hidden until submitted. Submit to view score, explanations, or retry." color="#2563eb" />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY10_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY10_MCQS.length}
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
                    Review Incorrect Only ({DAY10_MCQS.length - quizScore})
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
              {DAY10_MCQS.map((item, qIdx) => {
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
                {answeredCount < DAY10_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY10_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY10_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY10_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY10_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY10_MCQS.length})
                </button>
              </div>
            )}
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading icon={Lightbulb} title="14. Day 10 Summary & Revision Questions" subtitle="Key OOP concepts, important syntax, common mistakes, and revision prompts." color="#059669" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Concepts</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY10_SUMMARY.keyConcepts.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
                  <AlertTriangle size={16} /> Common Mistakes
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY10_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <CodeBlock title="Important Day 10 OOP Syntax" code={DAY10_SUMMARY.importantSyntax} language="python" />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Questions:</strong>
              <ol style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY10_SUMMARY.revisionQuestions.map((rq) => <li key={rq}>{rq}</li>)}
              </ol>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d10_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Assessment
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d10_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d10_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d10_quiz_summary') ? 'Day 10 Completed' : 'Mark Day 10 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
