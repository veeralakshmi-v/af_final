import React, { useState, useEffect } from 'react';
import {
  BookOpen, CheckCircle, Cpu, Layers, Code, Shield, Terminal, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target, Award,
  Search, RotateCcw, Send, Play, Eye, EyeOff, Compass, GitBranch
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY6_SECTIONS,
  DAY6_METADATA,
  DAY6_OBJECTIVES,
  WHY_FUNCTIONS_IMPORTANT,
  FUNCTION_INTRO_CONCEPTS,
  REPETITIVE_VS_FUNCTION_CODE,
  BUILTIN_FUNCTIONS_15,
  UDF_BASIC_EXAMPLES,
  PARAM_ARG_EXAMPLES,
  RETURN_STATEMENT_DATA,
  FOUR_FUNCTION_TYPES,
  DEFAULT_AND_KEYWORD_DATA,
  VARIABLE_SCOPE_DATA,
  ARGS_KWARGS_LAMBDA_DATA,
  NESTED_AND_AI_FUNCTIONS,
  DAY6_BEGINNER_ERRORS
} from './day6Data';
import {
  DAY6_SANDBOX_EXERCISES,
  DAY6_PRACTICALS,
  DAY6_DESCRIPTIVE_QUESTIONS,
  DAY6_CODING_EXERCISES,
  DAY6_INTERVIEW_QA,
  DAY6_MINI_PROJECT,
  DAY6_GLOSSARY,
  DAY6_MCQS,
  DAY6_SUMMARY
} from './day6PracticeData';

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

function FlowchartStrip({ title, steps, accent = '#2563eb' }) {
  return (
    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
      <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
        {steps.map((st, idx) => (
          <React.Fragment key={`${st}-${idx}`}>
            <div style={{
              flex: '1 1 115px',
              background: '#ffffff',
              border: `1.5px solid ${idx === 0 || idx === steps.length - 1 ? accent : '#cbd5e1'}`,
              borderRadius: '10px',
              padding: '0.55rem 0.7rem',
              fontSize: '0.79rem',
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
  constructor(val) {
    this.value = val;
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

function formatPyType(val) {
  if (val === null) return "<class 'NoneType'>";
  if (typeof val === 'boolean') return "<class 'bool'>";
  if (Array.isArray(val)) return "<class 'list'>";
  if (val && typeof val === 'object') return "<class 'dict'>";
  if (typeof val === 'number') return Number.isInteger(val) ? "<class 'int'>" : "<class 'float'>";
  return "<class 'str'>";
}

function formatPyValue(val) {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (Array.isArray(val)) return `[${val.map(v => typeof v === 'string' ? `'${v}'` : formatPyValue(v)).join(', ')}]`;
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

// Browser Python Day 6 Sandbox: supports def, return (single & multi), default params, keyword args, *args, **kwargs, lambda, scope, built-ins & control flow.
function runDay6PythonSimulator(source, simInputsRaw) {
  const inputsQueue = simInputsRaw.split(',').map(s => s.trim());
  let inputIdx = 0;
  const globalEnv = {};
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

  const invokeCallable = (callable, rawArgList, scopes, lineNo) => {
    if (scopes.length > 35) throw new Error(`RecursionError on line ${lineNo}: maximum call depth exceeded`);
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

    if (extraArgsName) fnScope.vars[extraArgsName] = posVals.slice(posCursor);
    else if (posCursor < posVals.length) {
      throw new Error(`TypeError on line ${lineNo}: ${callable.name}() received too many positional arguments`);
    }

    if (extraKwName) fnScope.vars[extraKwName] = kwVals;
    else if (Object.keys(kwVals).length > 0) {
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

  const evalExpr = (rawExpr, scopes, lineNo) => {
    const expr = rawExpr.trim();
    if (!expr) throw new Error(`SyntaxError on line ${lineNo}: invalid syntax`);

    // lambda p1, p2: expr
    if (expr.startsWith('lambda ')) {
      const colonIdx = expr.indexOf(':');
      if (colonIdx < 0) throw new Error(`SyntaxError on line ${lineNo}: expected ':' in lambda`);
      const paramsPart = expr.slice(7, colonIdx).trim();
      const bodyExpr = expr.slice(colonIdx + 1).trim();
      const params = parseParamList(paramsPart);
      return { isCallable: true, isLambda: true, name: '<lambda>', params, bodyExpr };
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
        case 'in': return typeof r === 'string' ? r.includes(String(l)) : Array.isArray(r) ? r.includes(l) : false;
        case 'not in': return typeof r === 'string' ? !r.includes(String(l)) : Array.isArray(r) ? !r.includes(l) : true;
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

    if (expr.startsWith('(') && expr.endsWith(')')) {
      return evalExpr(expr.slice(1, -1), scopes, lineNo);
    }

    if (expr.startsWith('[') && expr.endsWith(']')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevelArgs(inner).map(item => evalExpr(item, scopes, lineNo));
    }

    // String .strip() support
    const stripMatch = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)\.strip\(\)$/);
    if (stripMatch) {
      return String(getVar(stripMatch[1], scopes, lineNo)).trim();
    }

    // Dict/list indexing var[key]
    const idxMatch = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)\[(.+)\]$/);
    if (idxMatch) {
      const container = getVar(idxMatch[1], scopes, lineNo);
      const key = evalExpr(idxMatch[2], scopes, lineNo);
      return container[key];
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

      const evalArgs = rawArgs.map(a => evalExpr(a, scopes, lineNo));
      if (fnName === 'type') return formatPyType(evalArgs[0]);
      if (fnName === 'str') return formatPyValue(evalArgs[0]);
      if (fnName === 'bool') return Boolean(evalArgs[0]);
      if (fnName === 'len') return evalArgs[0]?.length ?? 0;
      if (fnName === 'abs') return Math.abs(evalArgs[0]);
      if (fnName === 'pow') return evalArgs[0] ** evalArgs[1];
      if (fnName === 'round') {
        const digits = evalArgs[1] ?? 0;
        const factor = 10 ** digits;
        return Math.round(evalArgs[0] * factor) / factor;
      }
      if (fnName === 'sum') {
        const arr = Array.isArray(evalArgs[0]) ? evalArgs[0] : evalArgs;
        return arr.reduce((a, b) => a + b, 0);
      }
      if (fnName === 'min') {
        const arr = Array.isArray(evalArgs[0]) ? evalArgs[0] : evalArgs;
        return Math.min(...arr);
      }
      if (fnName === 'max') {
        const arr = Array.isArray(evalArgs[0]) ? evalArgs[0] : evalArgs;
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

      // User-defined or lambda variable lookup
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

      // global var
      if (stmt.startsWith('global ')) {
        const gNames = stmt.slice(7).split(',').map(s => s.trim()).filter(Boolean);
        const currScope = scopes[scopes.length - 1];
        if (currScope.globals) gNames.forEach(n => currScope.globals.add(n));
        idx++;
        continue;
      }

      // return [expr [, expr...]]
      if (stmt === 'return' || stmt.startsWith('return ')) {
        const rest = stmt.slice(6).trim();
        if (!rest) throw new ReturnSignal(null);
        const parts = splitTopLevelArgs(rest);
        const val = parts.length > 1
          ? parts.map(p => evalExpr(p, scopes, curr.lineNo))
          : evalExpr(parts[0], scopes, curr.lineNo);
        throw new ReturnSignal(val);
      }

      // def func_name(params):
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

      // for x in iter:
      if (stmt.startsWith('for ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const forMatch = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([\s\S]+)$/);
        if (!forMatch) throw new Error(`SyntaxError on line ${curr.lineNo}: invalid for header`);
        const [, loopVar, iterExpr] = forMatch;
        const iterable = evalExpr(iterExpr, scopes, curr.lineNo);
        const items = typeof iterable === 'string'
          ? iterable.split('')
          : Array.isArray(iterable)
            ? iterable
            : (iterable && typeof iterable === 'object' ? Object.keys(iterable) : null);
        if (!items) throw new Error(`TypeError on line ${curr.lineNo}: object is not iterable`);
        const { bodyIndent, endIdx } = findChildSpan(linesArr, idx + 1, expectedIndent, curr.lineNo);
        for (const item of items) {
          tickStep(curr.lineNo);
          setVar(loopVar, item, scopes);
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

      // while cond:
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

      // if / elif / else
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

      // Compound assignments
      const compMatch = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=|\/=|\/\/=|%=|\*\*=)\s*([\s\S]+)$/);
      if (compMatch) {
        const [, vName, op, rhs] = compMatch;
        const curVal = getVar(vName, scopes, curr.lineNo);
        const rVal = evalExpr(rhs, scopes, curr.lineNo);
        const nextVal = op === '+=' ? curVal + rVal : op === '-=' ? curVal - rVal : op === '*=' ? curVal * rVal : op === '/=' ? curVal / rVal : op === '//=' ? Math.floor(curVal / rVal) : op === '%=' ? curVal % rVal : curVal ** rVal;
        setVar(vName, nextVal, scopes);
        idx++;
        continue;
      }

      // Assignment (single or tuple unpacking)
      let eqIdx = -1;
      let q = null;
      let depth = 0;
      for (let j = 0; j < stmt.length; j++) {
        const ch = stmt[j];
        if (q) {
          if (ch === q && stmt[j - 1] !== '\\') q = null;
        } else if (ch === '"' || ch === "'") q = ch;
        else if (ch === '(' || ch === '[' || ch === '{') depth++;
        else if (ch === ')' || ch === ']' || ch === '}') depth--;
        else if (depth === 0 && ch === '=' && stmt[j + 1] !== '=' && !'!<>=+-*/%'.includes(stmt[j - 1])) {
          eqIdx = j;
          break;
        }
      }

      if (eqIdx > 0) {
        const lhs = stmt.slice(0, eqIdx).trim();
        const rhs = stmt.slice(eqIdx + 1).trim();
        const lhsNames = splitTopLevelArgs(lhs);
        const val = evalExpr(rhs, scopes, curr.lineNo);
        if (lhsNames.length > 1) {
          if (!Array.isArray(val) || val.length !== lhsNames.length) {
            throw new Error(`ValueError on line ${curr.lineNo}: cannot unpack values`);
          }
          lhsNames.forEach((n, k) => setVar(n, val[k], scopes));
        } else {
          if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(lhs)) {
            throw new Error(`SyntaxError on line ${curr.lineNo}: invalid variable name '${lhs}'`);
          }
          setVar(lhs, val, scopes);
        }
        idx++;
        continue;
      }

      // Standalone expression / function call
      evalExpr(stmt, scopes, curr.lineNo);
      idx++;
    }
    return idx;
  };

  try {
    if (parsedLines.length > 0 && parsedLines[0].indent > 0) {
      throw new Error(`IndentationError on line ${parsedLines[0].lineNo}: unexpected indent`);
    }
    execBlock(parsedLines, 0, 0, [{ vars: globalEnv, globals: null }]);
    return {
      ok: true,
      output: outLines.length > 0 ? outLines.join('\n') : '(Program ran successfully with no output)'
    };
  } catch (err) {
    return {
      ok: false,
      output: `Traceback (Day 6 Python Sandbox):\n${err.message}`
    };
  }
}

export default function CertGenAIAgenticDay6({
  activeTab: rawTab = 'd6_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY6_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd6_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day6_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI & Sandbox states
  const [builtinFilter, setBuiltinFilter] = useState('');
  const [activeExerciseId, setActiveExerciseId] = useState(DAY6_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY6_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY6_SANDBOX_EXERCISES[0].defaultInput);
  const [sandboxResult, setSandboxResult] = useState(null);
  const [showExpectedBox, setShowExpectedBox] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [openSolutions, setOpenSolutions] = useState({});
  const [openCodingSolutions, setOpenCodingSolutions] = useState({});
  const [openCodingHints, setOpenCodingHints] = useState({});
  const [showSampleProject, setShowSampleProject] = useState(false);

  const [donePracticals, setDonePracticals] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day6_practicals');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Assignment, Interview, Glossary & Quiz state
  const [assignmentUrl, setAssignmentUrl] = useState('');
  const [assignmentNotes, setAssignmentNotes] = useState('');
  const [assignmentStatus, setAssignmentStatus] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [glossarySearch, setGlossarySearch] = useState('');
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem('lms_cert_genai_day6_practicals', JSON.stringify(donePracticals));
    } catch {
      // ignore
    }
  }, [donePracticals]);

  const isSectionCompleted = (secId) => {
    const key = `genai_agentic_ai:genai_agentic_m6:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m6:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m6:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try {
          localStorage.setItem('lms_cert_genai_day6_progress', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m6', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY6_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day6Percent = Math.round((completedCount / DAY6_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const activePreset = DAY6_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY6_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => {
    setSandboxResult(runDay6PythonSimulator(sandboxCode, sandboxInputs));
  };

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
            moduleId: 'genai_agentic_m6',
            tabId: 'd6_assignment_project',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 6 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day6_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch {
      // ignore
    }

    markSectionDone('d6_assignment_project', true);
    setAssignmentStatus('success:Day 6 Assignment & Mini Project saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY6_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY6_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day6_quiz', JSON.stringify({
        score: quizScore,
        total: DAY6_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch {
      // ignore
    }
    markSectionDone('d6_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 6 Completion Indicator */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY6_METADATA.module} • Day {DAY6_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 6 Completion: {completedCount} / {DAY6_SECTIONS.length} Sections ({day6Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY6_METADATA.duration} ({DAY6_METADATA.theoryHours} Theory + {DAY6_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day6Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION AND LEARNING OBJECTIVES */}
      {activeTab === 'd6_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Beginner Friendly • {DAY6_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY6_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY6_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY6_METADATA.course} • Day {DAY6_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 6: {DAY6_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              Across Days 3–5 you mastered variables, operators, conditionals, and loops. Today in Day 6, you organize code into clean, reusable Python functions—the exact building blocks AI engineers turn into Agentic Tools and ML pipelines.
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1.2rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 5 → Day 6 Link:</strong> Day 5 = Repeating Tasks with Loops • Day 6 = Packaging Reusable Logic into Functions.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.75rem' }}>
              {[
                ['Total Duration', DAY6_METADATA.duration],
                ['Theory Session', DAY6_METADATA.theoryHours],
                ['Practical Session', DAY6_METADATA.practicalHours],
                ['Prerequisite', 'Days 3, 4 & 5']
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.7rem 0.9rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#bfdbfe', fontWeight: 700, textTransform: 'uppercase' }}>{k}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Cpu}
              title="Why Functions Are Essential Across AI & Software Engineering"
              subtitle="Clean modular functions power everything from data cleaning to autonomous Agentic AI tools."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem' }}>
              {WHY_FUNCTIONS_IMPORTANT.map((item) => (
                <div key={item.area} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: '3px solid #2563eb', borderRadius: '12px', padding: '1rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.94rem', display: 'block', marginBottom: '0.35rem' }}>{item.area}</strong>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.55 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Target}
              title="Day 6 Learning Objectives"
              subtitle="By the end of this 3-hour class, you will be able to:"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
              {DAY6_OBJECTIVES.map((obj, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.8rem 1rem' }}>
                  <span style={{ background: '#2563eb', color: '#ffffff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 600 }}>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Compass}
              title="Day 6 Learning Sections (7 Steps)"
              subtitle="Navigate using the sidebar or click any card below."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY6_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Explain Python functions (def, parameters, return) using a simple Indian billing example.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d6_intro', 'd6_builtin_udf')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Built-in &amp; User-Defined Functions <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: BUILT-IN AND USER-DEFINED FUNCTIONS (Topics 1, 2, 3) */}
      {activeTab === 'd6_builtin_udf' && (
        <div>
          {/* Topic 1: Introduction to Functions */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={BookOpen}
              title="Topic 1: Introduction to Python Functions"
              subtitle="Why functions save code, reduce bugs, and turn messy scripts into modular blocks."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              {FUNCTION_INTRO_CONCEPTS.map((c) => (
                <div key={c.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.93rem', display: 'block', marginBottom: '4px' }}>{c.title}</strong>
                  <span style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>{c.desc}</span>
                </div>
              ))}
            </div>

            <FlowchartStrip
              title="Input -> Function -> Output Model"
              steps={['Input Arguments (price, qty)', 'Function Body Runs Logic', 'Return Calculated Value']}
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '0.9rem' }}>
                <strong style={{ color: '#991b1b', fontSize: '0.86rem' }}>Repetitive Code (Hard to Maintain)</strong>
                <CodeBlock title="Repeated Logic" code={REPETITIVE_VS_FUNCTION_CODE.withoutFn} language="python" />
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '0.9rem' }}>
                <strong style={{ color: '#166534', fontSize: '0.86rem' }}>Function-Based Reusable Code</strong>
                <CodeBlock title="Clean Modular Function" code={REPETITIVE_VS_FUNCTION_CODE.withFn} language="python" />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.5rem' }}>
              {REPETITIVE_VS_FUNCTION_CODE.realWorldExamples.map((ex) => (
                <div key={ex} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.5rem 0.75rem', fontSize: '0.81rem', color: '#0f172a', fontWeight: 600 }}>
                  {ex}
                </div>
              ))}
            </div>
          </div>

          {/* Topic 2: 15 Built-in Functions */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '0.85rem' }}>
              <SectionHeading
                icon={Cpu}
                title="Topic 2: 15 Essential Python Built-in Functions"
                subtitle="Ready-made tools included with Python—search or filter any function below."
                color="#7c3aed"
              />
              <div style={{ position: 'relative', minWidth: '215px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter built-in functions..."
                  value={builtinFilter}
                  onChange={(e) => setBuiltinFilter(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.83rem' }}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.8rem' }}>
              {BUILTIN_FUNCTIONS_15.filter(f =>
                `${f.fn} ${f.def} ${f.app}`.toLowerCase().includes(builtinFilter.trim().toLowerCase())
              ).map((f) => (
                <div key={f.fn} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <strong style={{ fontFamily: 'monospace', fontSize: '0.98rem', color: '#6d28d9' }}>{f.fn}</strong>
                    <span style={{ background: '#f5f3ff', color: '#6d28d9', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '999px' }}>
                      Returns: {f.ret}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.82rem', color: '#0f172a' }}>{f.def}</p>
                  <div style={{ fontSize: '0.77rem', color: '#475569', marginBottom: '0.4rem' }}>
                    <strong>Syntax:</strong> <code>{f.syn}</code> | <strong>Params:</strong> {f.params}
                  </div>
                  <div style={{ background: '#0f172a', color: '#f8fafc', borderRadius: '7px', padding: '0.45rem 0.65rem', fontFamily: 'monospace', fontSize: '0.78rem', marginBottom: '0.4rem' }}>
                    <div>{f.ex}</div>
                    <div style={{ color: '#34d399', marginTop: '2px' }}>→ {f.out}</div>
                  </div>
                  <div style={{ fontSize: '0.77rem', color: '#1e3a8a', background: '#eff6ff', borderRadius: '6px', padding: '0.35rem 0.55rem' }}>
                    <strong>Use:</strong> {f.app}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 3: User-Defined Functions */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Code}
              title="Topic 3: User-Defined Functions (def Keyword)"
              subtitle="Syntax, naming rules, 4-space indentation, function definition vs function call."
              color="#059669"
            />
            <FlowchartStrip
              title="Function Execution Flow"
              steps={['1. Python sees def greet_student(): (Stores recipe)', '2. Skips body until called', '3. Sees greet_student() call', '4. Jumps into body & runs', '5. Returns to next line']}
              accent="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.9rem' }}>
              {UDF_BASIC_EXAMPLES.map((ex) => (
                <div key={ex.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{ex.title}</strong>
                  <CodeBlock title="User-Defined Function" code={ex.code} language="python" />
                  <OutputTerminal output={ex.output} />
                  <ul style={{ margin: '0.5rem 0 0 0', paddingLeft: '1.15rem', fontSize: '0.79rem', color: '#334155', lineHeight: 1.5 }}>
                    {ex.notes.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d6_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d6_builtin_udf', 'd6_params_return')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Parameters, Arguments &amp; Return <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: PARAMETERS, ARGUMENTS AND RETURN VALUES (Topics 4, 5, 6, 7, 8) */}
      {activeTab === 'd6_params_return' && (
        <div>
          {/* Topic 4: Parameters & Arguments */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Layers}
              title="Topic 4: Parameters & Arguments"
              subtitle="Parameters live inside def parentheses; Arguments are the actual values supplied when calling."
            />
            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Parameter vs Argument:</strong> In <code>def greet_student(name):</code>, <code>name</code> is the <strong>parameter</strong>. In <code>greet_student("Arun")</code>, <code>"Arun"</code> is the <strong>argument</strong>.
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
              {PARAM_ARG_EXAMPLES.map((ex) => (
                <div key={ex.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{ex.title}</strong>
                  <CodeBlock title="Parameters & Arguments" code={ex.code} language="python" />
                  <OutputTerminal output={ex.output} />
                </div>
              ))}
            </div>
          </div>

          {/* Topic 5: Return Statement */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={ArrowRight}
              title="Topic 5: Return Statement vs print()"
              subtitle="Return single values, multiple values, or None when return is omitted."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>Single Return Value</strong>
                <CodeBlock title="calculate_total" code={RETURN_STATEMENT_DATA.mainExample} language="python" />
                <OutputTerminal output={RETURN_STATEMENT_DATA.mainOutput} />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>Returning Multiple Values</strong>
                <CodeBlock title="Tuple Unpacking" code={RETURN_STATEMENT_DATA.multiReturnExample} language="python" />
                <OutputTerminal output={RETURN_STATEMENT_DATA.multiReturnOutput} />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>No return &rarr; None</strong>
                <CodeBlock title="Default None" code={RETURN_STATEMENT_DATA.noReturnExample} language="python" />
                <OutputTerminal output={RETURN_STATEMENT_DATA.noReturnOutput} />
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', border: '1px solid #cbd5e1' }}>
                <thead>
                  <tr style={{ background: '#4c1d95', color: '#ffffff', textAlign: 'left' }}>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Feature</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>print()</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>return</th>
                  </tr>
                </thead>
                <tbody>
                  {RETURN_STATEMENT_DATA.printVsReturnRows.map(([k, p, r], idx) => (
                    <tr key={k} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '0.55rem 0.75rem', fontWeight: 800 }}>{k}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{p}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#166534', fontWeight: 600 }}>{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Topic 6: 4 Types of Functions */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={GitBranch}
              title="Topic 6: Four Categories of Functions"
              subtitle="All combinations of parameters (with / without) and return value (with / without)."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.9rem' }}>
              {FOUR_FUNCTION_TYPES.map((ft) => (
                <div key={ft.type} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: '4px solid #059669', borderRadius: '12px', padding: '1rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.93rem', display: 'block', marginBottom: '4px' }}>{ft.type}</strong>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.82rem', color: '#475569' }}>{ft.def}</p>
                  <FlowchartStrip title="Flow" steps={ft.flow} accent="#059669" />
                  <CodeBlock title="Example" code={ft.code} language="python" />
                  <OutputTerminal output={ft.out} />
                </div>
              ))}
            </div>
          </div>

          {/* Topics 7 & 8: Default & Keyword Arguments */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Shield}
              title="Topics 7 & 8: Default & Keyword Arguments"
              subtitle="Fallback default parameters, overriding defaults, and order-free keyword calls."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>Default Argument: course_details()</strong>
                <CodeBlock title="Default Parameter" code={DEFAULT_AND_KEYWORD_DATA.defaultEx} language="python" />
                <OutputTerminal output={DEFAULT_AND_KEYWORD_DATA.defaultOut} />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>Discount Default Override</strong>
                <CodeBlock title="apply_discount" code={DEFAULT_AND_KEYWORD_DATA.discountEx} language="python" />
                <OutputTerminal output={DEFAULT_AND_KEYWORD_DATA.discountOut} />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>Keyword Arguments (Any Order)</strong>
                <CodeBlock title="register_student" code={DEFAULT_AND_KEYWORD_DATA.keywordEx} language="python" />
                <OutputTerminal output={DEFAULT_AND_KEYWORD_DATA.keywordOut} />
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', border: '1px solid #cbd5e1' }}>
                <thead>
                  <tr style={{ background: '#1e3a8a', color: '#ffffff', textAlign: 'left' }}>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Aspect</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Positional Arguments</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Keyword Arguments</th>
                  </tr>
                </thead>
                <tbody>
                  {DEFAULT_AND_KEYWORD_DATA.posVsKeyRows.map(([k, p, kw], i) => (
                    <tr key={k} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '0.55rem 0.75rem', fontWeight: 800 }}>{k}</td>
                      <td style={{ padding: '0.55rem 0.75rem' }}>{p}</td>
                      <td style={{ padding: '0.55rem 0.75rem' }}>{kw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d6_builtin_udf')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Built-ins &amp; def
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d6_params_return', 'd6_scope_args_lambda')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Scope, *args &amp; Lambda <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: VARIABLE SCOPE, *ARGS, **KWARGS, LAMBDA, COMPOSITION, AI, ERRORS & SANDBOX */}
      {activeTab === 'd6_scope_args_lambda' && (
        <div>
          {/* Topic 9: Variable Scope */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Shield}
              title="Topic 9: Variable Scope (Local vs Global)"
              subtitle="Where variables live and why local scope keeps programs clean."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '0.9rem' }}>
                <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '3px' }}>Global Scope (Outer File)</strong>
                <span style={{ fontSize: '0.82rem', color: '#334155' }}>Declared outside all functions. Readable across the module.</span>
              </div>
              <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: '10px', padding: '0.9rem' }}>
                <strong style={{ color: '#5b21b6', display: 'block', marginBottom: '3px' }}>Local Scope (Inside Function)</strong>
                <span style={{ fontSize: '0.82rem', color: '#334155' }}>Created inside a function—destroyed once that function returns.</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem', marginBottom: '0.85rem' }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '0.9rem' }}>
                <strong style={{ color: '#166534', fontSize: '0.88rem' }}>Correct Scope Usage</strong>
                <CodeBlock title="Local + Global" code={VARIABLE_SCOPE_DATA.correctExample} language="python" />
                <OutputTerminal output={VARIABLE_SCOPE_DATA.correctOutput} />
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '0.9rem' }}>
                <strong style={{ color: '#991b1b', fontSize: '0.88rem' }}>Incorrect: Accessing Local Outside</strong>
                <CodeBlock title="NameError!" code={VARIABLE_SCOPE_DATA.wrongExample} language="python" />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.9rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.88rem' }}>Using global Keyword</strong>
                <CodeBlock title="global counter" code={VARIABLE_SCOPE_DATA.globalKeywordExample} language="python" />
                <OutputTerminal output={VARIABLE_SCOPE_DATA.globalKeywordOutput} />
              </div>
            </div>
            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>Best Practice:</strong> {VARIABLE_SCOPE_DATA.riskNote}
            </div>
          </div>

          {/* Topics 10 & 11: *args, **kwargs, Lambda */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Code}
              title="Topics 10 & 11: *args, **kwargs & Lambda Functions"
              subtitle="Flexible parameter packing and concise one-line anonymous lambda expressions."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem', marginBottom: '0.85rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>*args (Tuple of Positional Values)</strong>
                <CodeBlock title="Flexible Sum" code={ARGS_KWARGS_LAMBDA_DATA.argsExample} language="python" />
                <OutputTerminal output={ARGS_KWARGS_LAMBDA_DATA.argsOutput} />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>**kwargs (Dictionary of Named Values)</strong>
                <CodeBlock title="Flexible Student Info" code={ARGS_KWARGS_LAMBDA_DATA.kwargsExample} language="python" />
                <OutputTerminal output={ARGS_KWARGS_LAMBDA_DATA.kwargsOutput} />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>Lambda Functions (One-Line Anonymous)</strong>
                <CodeBlock title="lambda" code={ARGS_KWARGS_LAMBDA_DATA.lambdaExample} language="python" />
                <OutputTerminal output={ARGS_KWARGS_LAMBDA_DATA.lambdaOutput} />
              </div>
            </div>
            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Lambda Limitation:</strong> {ARGS_KWARGS_LAMBDA_DATA.lambdaLimitNote}
            </div>
          </div>

          {/* Topics 12 & 13: Nested Composition & Functions in AI */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Cpu}
              title="Topics 12 & 13: Function Composition & AI Workflows"
              subtitle="Calling helper functions inside main functions to mirror real AI engineering pipelines."
              color="#059669"
            />
            <FlowchartStrip
              title="AI Pipeline Workflow (Preparation for AI Models)"
              steps={['User Input', 'clean_text()', 'validate_prompt()', 'build_prompt()', 'Formatted Output']}
              accent="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.9rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.91rem', color: '#0f172a' }}>Topic 12: Nested GST Billing Composition</strong>
                <CodeBlock title="Composed Functions" code={NESTED_AND_AI_FUNCTIONS.compositionExample} language="python" />
                <OutputTerminal output={NESTED_AND_AI_FUNCTIONS.compositionOutput} />
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                <strong style={{ fontSize: '0.91rem', color: '#0f172a' }}>Topic 13: Rule-Based AI Pipeline Prep</strong>
                <CodeBlock title="Validation + Prompt Builder" code={NESTED_AND_AI_FUNCTIONS.aiPipelineExample} language="python" />
                <OutputTerminal output={NESTED_AND_AI_FUNCTIONS.aiPipelineOutput} />
              </div>
            </div>
          </div>

          {/* Topic 14: Common Function Errors */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={AlertTriangle}
              title="Topic 14: Common Function Errors (10 Mistakes & Fixes)"
              subtitle="Learn to recognize missing def, missing return, scope errors, TypeError, and NameError instantly."
              color="#dc2626"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(305px, 1fr))', gap: '0.85rem' }}>
              {DAY6_BEGINNER_ERRORS.map((err) => (
                <div key={err.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.25rem' }}>{err.title}</strong>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: '#475569' }}>{err.why}</p>
                  <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.55rem', marginBottom: '0.45rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#b91c1c' }}>INCORRECT</div>
                    <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: '0.78rem', color: '#7f1d1d', whiteSpace: 'pre-wrap' }}>{err.wrong}</pre>
                  </div>
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '0.55rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#15803d' }}>FIXED → {err.output}</div>
                    <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: '0.78rem', color: '#14532d', whiteSpace: 'pre-wrap' }}>{err.fixed}</pre>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Day 6 Python Function Sandbox */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Terminal}
              title="Interactive Python Function Practice Lab"
              subtitle="Test def functions, return values, default/keyword arguments, *args, lambdas, and local scope live!"
              color="#2563eb"
            />
            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>VS Code Workflow:</strong> Save your functions into <code>functions_lab.py</code>, press <strong>Ctrl+S</strong>, and run <code>python functions_lab.py</code> in Terminal (<strong>Ctrl+`</strong>).
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1rem 0' }}>
              {DAY6_SANDBOX_EXERCISES.map((ex) => (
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
                Simulated <code>input()</code> values (comma-separated, used in order):
              </label>
              <input
                type="text"
                value={sandboxInputs}
                onChange={(e) => setSandboxInputs(e.target.value)}
                placeholder="e.g. 500,3"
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
                  onClick={() => handleCopy('d6_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd6_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd6_sandbox' ? 'Copied' : 'Copy for VS Code'}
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

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d6_params_return')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Parameters &amp; Return
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d6_scope_args_lambda', 'd6_practicals')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 120-Min Practicals <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL ACTIVITIES (120 MINUTES — 7 PRACTICALS) */}
      {activeTab === 'd6_practicals' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <SectionHeading
                icon={Terminal}
                title="Day 6 Practical Session (120 Minutes Total)"
                subtitle="Complete all 7 modular function labs. Solutions stay hidden until clicked."
                color="#059669"
              />
              <div style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0', padding: '0.5rem 0.9rem', borderRadius: '10px', fontWeight: 800, fontSize: '0.85rem' }}>
                Completed: {donePracticals.length} / {DAY6_PRACTICALS.length} Labs
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.15rem', marginBottom: '1.5rem' }}>
            {DAY6_PRACTICALS.map((p) => {
              const isDone = donePracticals.includes(p.id);
              const showSol = Boolean(openSolutions[p.id]);
              return (
                <div key={p.id} style={{ ...BOX_STYLE, marginBottom: 0, borderLeft: `4px solid ${isDone ? '#10b981' : '#2563eb'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.6rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.06rem', fontWeight: 800, color: '#0f172a' }}>{p.title}</h3>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ background: '#eff6ff', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                        {p.duration}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDonePracticals(prev => prev.includes(p.id) ? prev.filter(x => x !== p.id) : [...prev, p.id])}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          border: `1px solid ${isDone ? '#10b981' : '#cbd5e1'}`,
                          background: isDone ? '#dcfce7' : '#ffffff',
                          color: isDone ? '#166534' : '#334155',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {isDone ? '✓ Done' : 'Mark Done'}
                      </button>
                    </div>
                  </div>

                  <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.86rem', color: '#334155' }}>
                    <strong>Objective:</strong> {p.objective}
                  </p>
                  <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.86rem', color: '#0f172a' }}>
                    <strong>Problem Statement:</strong> {p.problem}
                  </p>

                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem', marginBottom: '0.75rem' }}>
                    <strong style={{ fontSize: '0.84rem', color: '#0f172a', display: 'block', marginBottom: '0.35rem' }}>Step-by-Step Instructions:</strong>
                    <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                      {p.steps.map((s) => <li key={s}>{s}</li>)}
                    </ol>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <OutputTerminal label="Sample Input" output={p.sampleInput} />
                    <OutputTerminal label="Expected Output" output={p.expectedOutput} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px', padding: '0.65rem 0.85rem', fontSize: '0.82rem', color: '#78350f' }}>
                      <strong>Hint:</strong> {p.hints}
                    </div>
                    <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '0.65rem 0.85rem', fontSize: '0.82rem', color: '#1e3a8a' }}>
                      <strong>Your Task:</strong> {p.studentTask}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenSolutions(prev => ({ ...prev, [p.id]: !prev[p.id] }))}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0.45rem 0.9rem',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      background: showSol ? '#0f172a' : '#f8fafc',
                      color: showSol ? '#ffffff' : '#0f172a',
                      fontSize: '0.81rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {showSol ? <EyeOff size={14} /> : <Eye size={14} />}
                    {showSol ? 'Hide Solution Code' : 'View Solution Code (Try First!)'}
                  </button>

                  {showSol && <CodeBlock title={`Solution — Practical ${p.num}`} code={p.solutionCode} language="python" />}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d6_scope_args_lambda')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Scope, *args &amp; Lambda
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d6_practicals', 'd6_assignment_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Assignment &amp; Mini Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: ASSIGNMENT, MINI PROJECT & INTERVIEW PREP */}
      {activeTab === 'd6_assignment_project' && (
        <div>
          {/* Mini Project */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Award}
              title={`Mini Project: ${DAY6_MINI_PROJECT.title}`}
              subtitle={DAY6_MINI_PROJECT.subtitle}
              color="#7c3aed"
            />
            <FlowchartStrip title="Function Architecture Flow (8 Collaborating Functions)" steps={DAY6_MINI_PROJECT.flowchartSteps} accent="#7c3aed" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Inputs to Accept (9)</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY6_MINI_PROJECT.inputs.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#5b21b6', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>8 Required Functions</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', fontFamily: 'monospace', color: '#4c1d95', lineHeight: 1.6 }}>
                  {DAY6_MINI_PROJECT.requiredFunctions.map((fn) => <li key={fn}>{fn}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Deliverables (7)</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY6_MINI_PROJECT.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input (Fictional Student)" output={DAY6_MINI_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Admission Summary" output={DAY6_MINI_PROJECT.expectedOutput} />
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Evaluation Criteria (Total 100%)</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '0.6rem' }}>
                {DAY6_MINI_PROJECT.rubric.map((r) => (
                  <div key={r.criterion} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.55rem 0.75rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.81rem' }}>
                    <span style={{ color: '#334155', fontWeight: 600 }}>{r.criterion}</span>
                    <strong style={{ color: '#7c3aed' }}>{r.weight}</strong>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSampleProject(prev => !prev)}
              className="btn btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {showSampleProject ? <EyeOff size={15} /> : <Eye size={15} />}
              {showSampleProject ? 'Hide Completed Reference Project' : 'View Completed Reference Project (Reference Only)'}
            </button>

            {showSampleProject && (
              <div style={{ marginTop: '0.85rem' }}>
                <CodeBlock title="admission_system.py (Reference)" code={DAY6_MINI_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Function-by-Function Explanation:</strong>
                  <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    {DAY6_MINI_PROJECT.functionNotes.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Daily Assignment */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={PenTool}
              title="Day 6 Daily Assignment (10 Descriptive + 10 Coding Exercises)"
              subtitle="Write your own function solutions first before clicking Reveal Solution."
              color="#d97706"
            />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.94rem', display: 'block', marginBottom: '0.45rem' }}>Part A: 10 Descriptive Questions</strong>
              <ol style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.85rem', color: '#334155', lineHeight: 1.65 }}>
                {DAY6_DESCRIPTIVE_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
              </ol>
            </div>

            <strong style={{ color: '#0f172a', fontSize: '0.94rem', display: 'block', marginBottom: '0.6rem' }}>
              Part B: 10 Coding Exercises
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.85rem', marginBottom: '1.15rem' }}>
              {DAY6_CODING_EXERCISES.map((ex) => {
                const openSol = Boolean(openCodingSolutions[ex.num]);
                const openHint = Boolean(openCodingHints[ex.num]);
                return (
                  <div key={ex.num} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', marginBottom: '0.3rem' }}>
                      <strong style={{ color: '#1d4ed8', fontSize: '0.91rem' }}>{ex.num}. {ex.title}</strong>
                      <span style={{ background: ex.difficulty === 'Beginner' ? '#dcfce7' : '#fef3c7', color: ex.difficulty === 'Beginner' ? '#166534' : '#92400e', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '999px' }}>
                        {ex.difficulty}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>{ex.problem}</p>
                    <div style={{ fontSize: '0.78rem', color: '#475569', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.45rem 0.65rem', marginBottom: '0.55rem' }}>
                      <div><strong>Inputs:</strong> <code>{ex.inputs}</code></div>
                      <div style={{ marginTop: '3px' }}><strong>Expected Output:</strong> <span style={{ fontFamily: 'monospace', color: '#059669' }}>{ex.expectedOutput}</span></div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => setOpenCodingHints(prev => ({ ...prev, [ex.num]: !prev[ex.num] }))}
                        style={{ padding: '4px 9px', borderRadius: '7px', border: '1px solid #fcd34d', background: '#fffbeb', color: '#92400e', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer' }}
                      >
                        {openHint ? 'Hide Hint' : 'Hint'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenCodingSolutions(prev => ({ ...prev, [ex.num]: !prev[ex.num] }))}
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

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 6 Assignment &amp; Mini Project
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to admission_system.py, diagram & screenshots"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your admission_system.py code or descriptive answers here..."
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

          {/* 10 Interview Questions */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={HelpCircle}
              title="Interview Preparation: 10 Function Q&As"
              subtitle="Click any question card to inspect a beginner-friendly answer."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {DAY6_INTERVIEW_QA.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={item.q} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                      style={{ width: '100%', textAlign: 'left', padding: '0.8rem 1rem', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}
                    >
                      <span>{item.q}</span>
                      {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {open && (
                      <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid #e2e8f0', background: '#ffffff', fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d6_practicals')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Practical Activities
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d6_assignment_project', 'd6_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 20-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 20-MCQ QUIZ, GLOSSARY & DAY 6 SUMMARY */}
      {activeTab === 'd6_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={CheckCircle}
                title="Day 6 Interactive Quiz: 20 Function Questions"
                subtitle="Answers remain hidden until submitted. Review wrong answers with explanations or retry."
                color="#2563eb"
              />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY6_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY6_MCQS.length}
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
                    All Questions (20)
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('incorrect')}
                    style={{ padding: '4px 11px', borderRadius: '7px', border: reviewFilter === 'incorrect' ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: reviewFilter === 'incorrect' ? '#fee2e2' : '#ffffff', color: '#991b1b', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    Review Incorrect Only ({DAY6_MCQS.length - quizScore})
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
              {DAY6_MCQS.map((item, qIdx) => {
                const picked = quizAnswers[qIdx];
                const isWrong = quizSubmitted && picked !== item.ans;
                if (quizSubmitted && reviewFilter === 'incorrect' && !isWrong) return null;

                return (
                  <div key={qIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem 1.15rem' }}>
                    <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.93rem', marginBottom: '0.65rem', whiteSpace: 'pre-line' }}>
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
                {answeredCount < DAY6_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY6_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY6_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY6_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY6_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY6_MCQS.length})
                </button>
              </div>
            )}
          </div>

          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={BookOpen}
                title="Python Glossary: 15 Function Terms"
                subtitle="Search and revise core Day 6 function vocabulary."
              />
              <div style={{ position: 'relative', minWidth: '220px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter 15 terms..."
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: '0.75rem' }}>
              {DAY6_GLOSSARY.filter(g =>
                `${g.term} ${g.def}`.toLowerCase().includes(glossarySearch.trim().toLowerCase())
              ).map((g) => (
                <div key={g.term} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.88rem', display: 'block', marginBottom: '3px' }}>{g.term}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{g.def}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Lightbulb}
              title="Day 6 Summary & Revision Notes"
              subtitle="Complete recap of built-ins, def, return, scope, *args/**kwargs, lambda, and outcomes."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Takeaways &amp; Outcomes</strong>
                <ul style={{ margin: '0 0 0.5rem 0', paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY6_SUMMARY.takeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: '#1d4ed8', lineHeight: 1.5 }}>
                  {DAY6_SUMMARY.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Skills &amp; Functions Learned</strong>
                <ul style={{ margin: '0 0 0.5rem 0', paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY6_SUMMARY.skills.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', fontFamily: 'monospace', color: '#0f172a', lineHeight: 1.5 }}>
                  {DAY6_SUMMARY.functionsLearned.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#166534', display: 'block', marginBottom: '0.4rem' }}>Practicals Status (120 Mins)</strong>
                <ul style={{ margin: '0 0 0.55rem 0', paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#14532d', lineHeight: 1.55 }}>
                  {DAY6_SUMMARY.practicalsStatus.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <strong style={{ color: '#0f172a', fontSize: '0.82rem', display: 'block' }}>Completed in Checklist: {donePracticals.length} / {DAY6_PRACTICALS.length}</strong>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'block', marginBottom: '0.4rem' }}>Common Mistakes to Avoid</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY6_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <CodeBlock title="Important Day 6 Modular Function Syntax" code={DAY6_SUMMARY.importantSyntax.join('\n')} language="python" />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Notes:</strong>
              <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY6_SUMMARY.revisionNotes.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d6_assignment_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Mini Project
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d6_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d6_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d6_quiz_summary') ? 'Day 6 Completed' : 'Mark Day 6 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
