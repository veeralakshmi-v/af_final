import React, { useState, useEffect } from 'react';
import {
  BookOpen, CheckCircle, Cpu, Layers, Code, Shield, Terminal, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, Copy, Check,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target, Award,
  Search, RotateCcw, Send, Play, Eye, EyeOff, Compass, RefreshCw, GitBranch
} from 'lucide-react';
import { CodeBlock } from '../../utils/codeHighlight';
import {
  DAY5_SECTIONS,
  DAY5_METADATA,
  DAY5_OBJECTIVES,
  WHY_LOOPS_FOR_AI,
  LOOP_INTRO_BASICS,
  REPETITIVE_VS_LOOP_COMPARE,
  FOR_LOOP_PROGRAMS,
  RANGE_FORMS,
  RANGE_PROGRAMS,
  WHILE_LOOP_PROGRAMS,
  FOR_VS_WHILE_ROWS,
  BREAK_EXAMPLES,
  CONTINUE_EXAMPLES,
  PASS_EXAMPLES,
  NESTED_LOOP_PROGRAMS,
  LOOP_CONDITION_PROGRAMS,
  COUNTER_ACCUMULATOR_EXAMPLES,
  MENU_DRIVEN_EXAMPLES,
  DAY5_BEGINNER_ERRORS
} from './day5Data';
import {
  DAY5_SANDBOX_EXERCISES,
  DAY5_PRACTICALS,
  DAY5_DESCRIPTIVE_QUESTIONS,
  DAY5_CODING_EXERCISES,
  DAY5_INTERVIEW_QA,
  DAY5_MINI_PROJECT,
  DAY5_GLOSSARY,
  DAY5_MCQS,
  DAY5_SUMMARY
} from './day5PracticeData';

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
        {steps.map((st, idx) => {
          const isCheck = st.includes('?') || st.toLowerCase().includes('repeat') || st.toLowerCase().includes('check');
          return (
            <React.Fragment key={st}>
              <div style={{
                flex: '1 1 115px',
                background: isCheck ? '#eff6ff' : '#ffffff',
                border: `1.5px solid ${isCheck ? accent : '#cbd5e1'}`,
                borderRadius: isCheck ? '18px' : '8px',
                padding: '0.55rem 0.7rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: isCheck ? '#1e3a8a' : '#0f172a',
                textAlign: 'center'
              }}>
                {st}
              </div>
              {idx < steps.length - 1 && <ArrowRight size={14} color="#64748b" style={{ flexShrink: 0 }} />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

class BreakSignal {}
class ContinueSignal {}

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
  if (typeof val === 'number') return Number.isInteger(val) ? "<class 'int'>" : "<class 'float'>";
  return "<class 'str'>";
}

function formatPyValue(val) {
  if (val === null) return 'None';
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

function buildRange(args, lineNo) {
  if (args.length < 1 || args.length > 3) {
    throw new Error(`TypeError on line ${lineNo}: range expected 1 to 3 arguments`);
  }
  let start = 0;
  let stop = 0;
  let step = 1;
  if (args.length === 1) {
    stop = args[0];
  } else if (args.length === 2) {
    start = args[0];
    stop = args[1];
  } else {
    [start, stop, step] = args;
  }
  if (!Number.isInteger(start) || !Number.isInteger(stop) || !Number.isInteger(step)) {
    throw new Error(`TypeError on line ${lineNo}: range() arguments must be integers`);
  }
  if (step === 0) throw new Error(`ValueError on line ${lineNo}: range() arg 3 must not be zero`);
  const arr = [];
  if (step > 0) {
    for (let x = start; x < stop && arr.length < 1500; x += step) arr.push(x);
  } else {
    for (let x = start; x > stop && arr.length < 1500; x += step) arr.push(x);
  }
  return arr;
}

// Browser Python Day 5 Simulator: supports for/while loops, range(), nested loops, break/continue/pass, counters/accumulators & conditionals.
function runDay5PythonSimulator(source, simInputsRaw) {
  const inputsQueue = simInputsRaw.split(',').map(s => s.trim());
  let inputIdx = 0;
  const env = {};
  const outLines = [];
  let totalSteps = 0;
  const MAX_STEPS = 2000;

  const tickStep = (lineNo) => {
    totalSteps++;
    if (totalSteps > MAX_STEPS) {
      throw new Error(`InfiniteLoopGuard (line ${lineNo}): Stopped after ${MAX_STEPS} steps—check your while condition, increment (i += 1), or break statement.`);
    }
  };

  const stripComment = (line) => {
    let q = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) {
        if (ch === q && line[i - 1] !== '\\') q = null;
      } else if (ch === '"' || ch === "'") {
        q = ch;
      } else if (ch === '#') {
        return line.slice(0, i);
      }
    }
    return line;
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

    if (expr.startsWith('not ') || expr.startsWith('not(')) {
      return !evalExpr(expr.slice(3), lineNo);
    }

    const cmpHit = findTopLevelToken(expr, ['not in', 'is not', '==', '!=', '>=', '<=', '>', '<', 'in', 'is'], false);
    if (cmpHit) {
      const l = evalExpr(expr.slice(0, cmpHit.idx), lineNo);
      const r = evalExpr(expr.slice(cmpHit.idx + cmpHit.op.length), lineNo);
      switch (cmpHit.op) {
        case '==': return l === r;
        case '!=': return l !== r;
        case '>':
          if (typeof l !== typeof r) throw new Error(`TypeError on line ${lineNo}: '>' not supported between '${typeof l}' and '${typeof r}'`);
          return l > r;
        case '<':
          if (typeof l !== typeof r) throw new Error(`TypeError on line ${lineNo}: '<' not supported between '${typeof l}' and '${typeof r}'`);
          return l < r;
        case '>=':
          if (typeof l !== typeof r) throw new Error(`TypeError on line ${lineNo}: '>=' not supported between '${typeof l}' and '${typeof r}'`);
          return l >= r;
        case '<=':
          if (typeof l !== typeof r) throw new Error(`TypeError on line ${lineNo}: '<=' not supported between '${typeof l}' and '${typeof r}'`);
          return l <= r;
        case 'in':
          if (typeof r === 'string') return r.includes(String(l));
          if (Array.isArray(r)) return r.includes(l);
          throw new Error(`TypeError on line ${lineNo}: argument is not iterable`);
        case 'not in':
          if (typeof r === 'string') return !r.includes(String(l));
          if (Array.isArray(r)) return !r.includes(l);
          throw new Error(`TypeError on line ${lineNo}: argument is not iterable`);
        case 'is': return l === r;
        case 'is not': return l !== r;
        default: break;
      }
    }

    const addHit = findTopLevelToken(expr, ['+', '-'], true);
    if (addHit) {
      const l = evalExpr(expr.slice(0, addHit.idx), lineNo);
      const r = evalExpr(expr.slice(addHit.idx + 1), lineNo);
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
      const l = evalExpr(expr.slice(0, mulHit.idx), lineNo);
      const r = evalExpr(expr.slice(mulHit.idx + mulHit.op.length), lineNo);
      if (typeof l !== 'number' || typeof r !== 'number') {
        throw new Error(`TypeError on line ${lineNo}: non-numeric operand for ${mulHit.op}`);
      }
      if (mulHit.op === '*') return l * r;
      if (r === 0) throw new Error(`ZeroDivisionError on line ${lineNo}: division by zero`);
      if (mulHit.op === '/') return l / r;
      if (mulHit.op === '//') return Math.floor(l / r);
      if (mulHit.op === '%') return ((l % r) + r) % r;
    }

    const powHit = findTopLevelToken(expr, ['**'], false);
    if (powHit) {
      const l = evalExpr(expr.slice(0, powHit.idx), lineNo);
      const r = evalExpr(expr.slice(powHit.idx + 2), lineNo);
      if (typeof l !== 'number' || typeof r !== 'number') throw new Error(`TypeError on line ${lineNo}: unsupported operand for **`);
      return l ** r;
    }

    if (expr.startsWith('(') && expr.endsWith(')')) {
      return evalExpr(expr.slice(1, -1), lineNo);
    }

    if (expr.startsWith('[') && expr.endsWith(']')) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevelArgs(inner).map(item => evalExpr(item, lineNo));
    }

    // List indexing var[idx]
    const idxMatch = expr.match(/^([A-Za-z_][A-Za-z0-9_]*)\[(.+)\]$/);
    if (idxMatch) {
      const target = evalExpr(idxMatch[1], lineNo);
      const iVal = evalExpr(idxMatch[2], lineNo);
      if (Array.isArray(target) || typeof target === 'string') return target[iVal];
    }

    if (
      (expr.startsWith('"') && expr.endsWith('"') && expr.length >= 2) ||
      (expr.startsWith("'") && expr.endsWith("'") && expr.length >= 2)
    ) {
      return expr.slice(1, -1);
    }
    if (
      ((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) &&
      expr.length >= 3
    ) {
      const inner = expr.slice(2, -1);
      return inner.replace(/\{([^}]+)\}/g, (_, sub) => formatPyValue(evalExpr(sub, lineNo)));
    }

    if (expr === 'True') return true;
    if (expr === 'False') return false;
    if (expr === 'None') return null;
    if (/^-?\d+$/.test(expr)) return parseInt(expr, 10);
    if (/^-?\d+\.\d+$/.test(expr)) return parseFloat(expr);

    const callMatch = expr.match(/^(input|int|float|str|bool|type|range)\(([\s\S]*)\)$/);
    if (callMatch) {
      const fn = callMatch[1];
      const inner = callMatch[2].trim();
      if (fn === 'input') {
        const promptText = inner ? String(evalExpr(inner, lineNo)) : '';
        const provided = inputsQueue[inputIdx] !== undefined ? inputsQueue[inputIdx] : '0';
        inputIdx++;
        if (promptText) outLines.push(`${promptText}${provided}`);
        return String(provided);
      }
      if (fn === 'range') {
        const rArgs = inner ? splitTopLevelArgs(inner).map(a => evalExpr(a, lineNo)) : [];
        return buildRange(rArgs, lineNo);
      }
      const val = evalExpr(inner, lineNo);
      if (fn === 'type') return formatPyType(val);
      if (fn === 'str') return formatPyValue(val);
      if (fn === 'bool') return Boolean(val);
      if (fn === 'int') {
        if (typeof val === 'boolean') return val ? 1 : 0;
        if (typeof val === 'number') return Math.trunc(val);
        if (typeof val === 'string' && /^-?\d+$/.test(val.trim())) return parseInt(val.trim(), 10);
        throw new Error(`ValueError on line ${lineNo}: invalid literal for int(): '${val}'`);
      }
      if (fn === 'float') {
        if (typeof val === 'boolean') return val ? 1.0 : 0.0;
        if (typeof val === 'number') return val;
        if (typeof val === 'string' && /^-?\d+(\.\d+)?$/.test(val.trim())) return parseFloat(val.trim());
        throw new Error(`ValueError on line ${lineNo}: could not convert string to float: '${val}'`);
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
    const indent = clean.search(/\S/);
    parsedLines.push({ lineNo: i + 1, indent, text: trimmed });
  }

  const findChildSpan = (bodyStart, parentIndent, headerLineNo) => {
    if (bodyStart >= parsedLines.length || parsedLines[bodyStart].indent <= parentIndent) {
      throw new Error(`IndentationError on line ${headerLineNo + 1}: expected an indented block`);
    }
    const bodyIndent = parsedLines[bodyStart].indent;
    let scan = bodyStart;
    while (scan < parsedLines.length && parsedLines[scan].indent >= bodyIndent) {
      scan++;
    }
    return { bodyIndent, endIdx: scan };
  };

  const execBlock = (startIdx, expectedIndent) => {
    let idx = startIdx;
    while (idx < parsedLines.length) {
      const curr = parsedLines[idx];
      if (curr.indent < expectedIndent) return idx;
      if (curr.indent > expectedIndent) {
        throw new Error(`IndentationError on line ${curr.lineNo}: unexpected indent`);
      }
      tickStep(curr.lineNo);

      const stmt = curr.text;

      // break / continue / pass
      if (stmt === 'break') throw new BreakSignal();
      if (stmt === 'continue') throw new ContinueSignal();
      if (stmt === 'pass') {
        idx++;
        continue;
      }

      // for <var> in <iterable>:
      if (stmt.startsWith('for ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const forMatch = stmt.slice(4, -1).match(/^([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([\s\S]+)$/);
        if (!forMatch) throw new Error(`SyntaxError on line ${curr.lineNo}: invalid for loop header`);
        const [, loopVar, iterExpr] = forMatch;
        const iterable = evalExpr(iterExpr, curr.lineNo);
        const items = typeof iterable === 'string' ? iterable.split('') : Array.isArray(iterable) ? iterable : null;
        if (!items) throw new Error(`TypeError on line ${curr.lineNo}: object is not iterable`);
        const { bodyIndent, endIdx } = findChildSpan(idx + 1, expectedIndent, curr.lineNo);
        for (const item of items) {
          tickStep(curr.lineNo);
          env[loopVar] = item;
          try {
            execBlock(idx + 1, bodyIndent);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        idx = endIdx;
        continue;
      }

      // while <cond>:
      if (stmt.startsWith('while ')) {
        if (!stmt.endsWith(':')) throw new Error(`SyntaxError on line ${curr.lineNo}: expected ':'`);
        const condExpr = stmt.slice(6, -1).trim();
        const { bodyIndent, endIdx } = findChildSpan(idx + 1, expectedIndent, curr.lineNo);
        while (evalExpr(condExpr, curr.lineNo)) {
          tickStep(curr.lineNo);
          try {
            execBlock(idx + 1, bodyIndent);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        idx = endIdx;
        continue;
      }

      // if / elif / else chain
      if (stmt.startsWith('if ') || stmt === 'if:') {
        const chainStart = idx;
        let handled = false;
        while (idx < parsedLines.length && parsedLines[idx].indent === expectedIndent) {
          const branch = parsedLines[idx];
          const bText = branch.text;
          const isIf = idx === chainStart;
          const isElif = bText.startsWith('elif ');
          const isElse = bText.startsWith('else');
          if (idx > chainStart && !isElif && !isElse) break;
          if (!bText.endsWith(':')) throw new Error(`SyntaxError on line ${branch.lineNo}: expected ':'`);

          let takeBranch = false;
          if (!handled) {
            if (isElse) {
              if (bText !== 'else:') throw new Error(`SyntaxError on line ${branch.lineNo}: expected 'else:'`);
              takeBranch = true;
            } else {
              const condStr = isIf ? bText.slice(3, -1).trim() : bText.slice(5, -1).trim();
              takeBranch = Boolean(evalExpr(condStr, branch.lineNo));
            }
          }

          const { bodyIndent, endIdx } = findChildSpan(idx + 1, expectedIndent, branch.lineNo);
          if (takeBranch) {
            handled = true;
            execBlock(idx + 1, bodyIndent);
          }
          idx = endIdx;
          if (isElse) break;
        }
        continue;
      }

      if (stmt.startsWith('elif ') || stmt.startsWith('else')) {
        throw new Error(`SyntaxError on line ${curr.lineNo}: '${stmt.split(/[:\s]/)[0]}' without matching 'if'`);
      }

      // print(...)
      const printMatch = stmt.match(/^print\(([\s\S]*)\)$/);
      if (printMatch) {
        const inner = printMatch[1].trim();
        if (!inner) outLines.push('');
        else outLines.push(splitTopLevelArgs(inner).map(a => formatPyValue(evalExpr(a, curr.lineNo))).join(' '));
        idx++;
        continue;
      }

      // Compound assignments (+=, -=, *=, /=, //=, %=, **=)
      const compMatch = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(\+=|-=|\*=|\/=|\/\/=|%=|\*\*=)\s*([\s\S]+)$/);
      if (compMatch) {
        const [, vName, op, rhs] = compMatch;
        if (!(vName in env)) throw new Error(`NameError on line ${curr.lineNo}: name '${vName}' is not defined`);
        const rightVal = evalExpr(rhs, curr.lineNo);
        const curVal = env[vName];
        if (op === '+=') env[vName] = curVal + rightVal;
        else if (op === '-=') env[vName] = curVal - rightVal;
        else if (op === '*=') env[vName] = curVal * rightVal;
        else if (op === '/=') env[vName] = curVal / rightVal;
        else if (op === '//=') env[vName] = Math.floor(curVal / rightVal);
        else if (op === '%=') env[vName] = curVal % rightVal;
        else if (op === '**=') env[vName] = curVal ** rightVal;
        idx++;
        continue;
      }

      // Standard assignment
      let eqIdx = -1;
      let q = null;
      for (let j = 0; j < stmt.length; j++) {
        const ch = stmt[j];
        if (q) {
          if (ch === q && stmt[j - 1] !== '\\') q = null;
        } else if (ch === '"' || ch === "'") q = ch;
        else if (ch === '=' && stmt[j + 1] !== '=' && !'!<>=+-*/%'.includes(stmt[j - 1])) {
          eqIdx = j;
          break;
        }
      }

      if (eqIdx > 0) {
        const lhs = stmt.slice(0, eqIdx).trim();
        const rhs = stmt.slice(eqIdx + 1).trim();
        if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(lhs)) {
          throw new Error(`SyntaxError on line ${curr.lineNo}: invalid variable name '${lhs}'`);
        }
        env[lhs] = evalExpr(rhs, curr.lineNo);
        idx++;
        continue;
      }

      throw new Error(`SyntaxError on line ${curr.lineNo}: invalid syntax -> ${stmt}`);
    }
    return idx;
  };

  try {
    if (parsedLines.length > 0 && parsedLines[0].indent > 0) {
      throw new Error(`IndentationError on line ${parsedLines[0].lineNo}: unexpected indent`);
    }
    execBlock(0, 0);
    return {
      ok: true,
      output: outLines.length > 0 ? outLines.join('\n') : '(Program ran successfully with no output)'
    };
  } catch (err) {
    if (err instanceof BreakSignal || err instanceof ContinueSignal) {
      return { ok: false, output: 'SyntaxError: break/continue outside loop' };
    }
    return { ok: false, output: `Traceback (Day 5 Python Sandbox):\n${err.message}` };
  }
}

export default function CertGenAIAgenticDay5({
  activeTab: rawTab = 'd5_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask: _onSubmitTask
}) {
  const activeTab = DAY5_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd5_intro';

  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day5_progress');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sandbox & toggle states
  const [activeExerciseId, setActiveExerciseId] = useState(DAY5_SANDBOX_EXERCISES[0].id);
  const [sandboxCode, setSandboxCode] = useState(DAY5_SANDBOX_EXERCISES[0].code);
  const [sandboxInputs, setSandboxInputs] = useState(DAY5_SANDBOX_EXERCISES[0].defaultInput);
  const [sandboxResult, setSandboxResult] = useState(null);
  const [showExpectedBox, setShowExpectedBox] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [openSolutions, setOpenSolutions] = useState({});
  const [openCodingSolutions, setOpenCodingSolutions] = useState({});
  const [openCodingHints, setOpenCodingHints] = useState({});
  const [showSampleProject, setShowSampleProject] = useState(false);

  const [donePracticals, setDonePracticals] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day5_practicals');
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
      localStorage.setItem('lms_cert_genai_day5_practicals', JSON.stringify(donePracticals));
    } catch {
      // ignore
    }
  }, [donePracticals]);

  const isSectionCompleted = (secId) => {
    const key = `genai_agentic_ai:genai_agentic_m5:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m5:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m5:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try {
          localStorage.setItem('lms_cert_genai_day5_progress', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m5', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY5_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day5Percent = Math.round((completedCount / DAY5_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const activePreset = DAY5_SANDBOX_EXERCISES.find(e => e.id === activeExerciseId) || DAY5_SANDBOX_EXERCISES[0];

  const handleSelectExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setSandboxCode(ex.code);
    setSandboxInputs(ex.defaultInput);
    setSandboxResult(null);
    setShowExpectedBox(false);
  };

  const handleRunSandbox = () => {
    setSandboxResult(runDay5PythonSimulator(sandboxCode, sandboxInputs));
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
            moduleId: 'genai_agentic_m5',
            tabId: 'd5_assignment_project',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 5 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day5_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch {
      // ignore
    }

    markSectionDone('d5_assignment_project', true);
    setAssignmentStatus('success:Day 5 Assignment & Mini Project saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY5_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY5_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day5_quiz', JSON.stringify({
        score: quizScore,
        total: DAY5_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch {
      // ignore
    }
    markSectionDone('d5_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 5 Completion Indicator */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY5_METADATA.module} • Day {DAY5_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 5 Completion: {completedCount} / {DAY5_SECTIONS.length} Sections ({day5Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY5_METADATA.duration} ({DAY5_METADATA.theoryHours} Theory + {DAY5_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day5Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION AND LEARNING OBJECTIVES */}
      {activeTab === 'd5_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Beginner Friendly • {DAY5_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY5_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY5_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY5_METADATA.course} • Day {DAY5_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 5: {DAY5_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.1rem 0', color: '#dbeafe', fontSize: '0.98rem', lineHeight: 1.6, maxWidth: '840px' }}>
              In Day 4 you taught Python how to make one-time decisions with if / elif / else. Today in Day 5, you unlock iterative programming—allowing Python to process 50 students, 1,000 sales rows, or continuous AI chat loops automatically without repeating code.
            </p>

            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1.2rem', fontSize: '0.88rem', color: '#eff6ff' }}>
              <strong>Day 4 → Day 5 Link:</strong> Day 4 = Single Smart Decisions • Day 5 = Repeating Decisions &amp; Calculations at Scale with Loops.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.75rem' }}>
              {[
                ['Total Duration', DAY5_METADATA.duration],
                ['Theory Session', DAY5_METADATA.theoryHours],
                ['Practical Session', DAY5_METADATA.practicalHours],
                ['Prerequisite', 'Days 3 & 4 Completed']
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.7rem 0.9rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#bfdbfe', fontWeight: 700, textTransform: 'uppercase' }}>{k}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Loops Matter in AI & Automation */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Cpu}
              title="Why Loops Matter in AI, ML, Data Processing & Automation"
              subtitle="Without loops, AI training, batch billing, and autonomous agent cycles could not repeat across thousands of records."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem' }}>
              {WHY_LOOPS_FOR_AI.map((item) => (
                <div key={item.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: '3px solid #2563eb', borderRadius: '12px', padding: '1rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.95rem', display: 'block', marginBottom: '0.35rem' }}>{item.title}</strong>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569', lineHeight: 1.55 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 12 Learning Objectives */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Target}
              title="Day 5 Learning Objectives (12 Goals)"
              subtitle="By the end of this 3-hour session, you will be able to:"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: '0.75rem' }}>
              {DAY5_OBJECTIVES.map((obj, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.8rem 1rem' }}>
                  <span style={{ background: '#2563eb', color: '#ffffff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 600 }}>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 7-Section Day 5 Roadmap */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Compass}
              title="Day 5 Learning Sections (7 Steps)"
              subtitle="Use the sidebar or click any step below."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY5_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Explain Python for loops, range(), and while loops with an Indian attendance example.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d5_intro', 'd5_for_range')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: For Loop &amp; range() <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: FOR LOOP AND RANGE() FUNCTION (Topics 1, 2, 3) */}
      {activeTab === 'd5_for_range' && (
        <div>
          {/* Topic 1: Intro to Loops */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={RefreshCw}
              title="Topic 1: Introduction to Loops & Repetitive Execution"
              subtitle="Why repeating code manually breaks down and how loops solve real-world repetition cleanly."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              {LOOP_INTRO_BASICS.map((b) => (
                <div key={b.term} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.93rem', display: 'block', marginBottom: '4px' }}>{b.term}</strong>
                  <span style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>{b.def}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '0.9rem' }}>
                <strong style={{ color: '#991b1b', fontSize: '0.86rem' }}>Repetitive Code (Without Loop)</strong>
                <CodeBlock title="Manual Repetition (Avoid!)" code={REPETITIVE_VS_LOOP_COMPARE.withoutLoop} language="python" />
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '0.9rem' }}>
                <strong style={{ color: '#166534', fontSize: '0.86rem' }}>Clean Loop-Based Code</strong>
                <CodeBlock title="Loop Solution (Scalable)" code={REPETITIVE_VS_LOOP_COMPARE.withLoop} language="python" />
              </div>
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.88rem', display: 'block', marginBottom: '0.4rem' }}>6 Real-World Loop Applications</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.45rem', fontSize: '0.82rem', color: '#334155' }}>
                {REPETITIVE_VS_LOOP_COMPARE.realWorldApps.map((app) => (
                  <div key={app} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.5rem 0.7rem' }}>
                    {app}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Topic 2: Python For Loop */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Code}
              title="Topic 2: Python for Loop"
              subtitle="Syntax, loop variable, indentation, iteration tracing, and 7 core examples."
              color="#7c3aed"
            />
            <FlowchartStrip
              title="For Loop Execution Flow"
              steps={['Start Sequence', 'Assign Next Item to Loop Var', 'Run Indented Body', 'More Items? Repeat', 'Loop Ends']}
              accent="#7c3aed"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.9rem' }}>
              {FOR_LOOP_PROGRAMS.map((p) => (
                <div key={p.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{p.title}</strong>
                  <p style={{ margin: '0.2rem 0 0.45rem 0', fontSize: '0.81rem', color: '#475569' }}>{p.problem}</p>
                  <CodeBlock title="for Loop Code" code={p.code} language="python" />
                  <OutputTerminal output={p.output} />
                  <div style={{ marginTop: '0.5rem', background: '#eff6ff', borderRadius: '7px', padding: '0.45rem 0.65rem', fontSize: '0.78rem', color: '#1e3a8a' }}>
                    <strong>Trace:</strong> {p.trace}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 3: Python range() Function */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Layers}
              title="Topic 3: Python range() Function"
              subtitle="Understand start, stop (excluded!), positive steps, negative steps, and 8 practical series."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
              {RANGE_FORMS.map((rf) => (
                <div key={rf.form} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: '3px solid #059669', borderRadius: '10px', padding: '0.85rem' }}>
                  <div style={{ fontFamily: 'monospace', fontWeight: 800, color: '#059669', fontSize: '0.9rem' }}>{rf.form}</div>
                  <div style={{ fontSize: '0.81rem', color: '#334155', margin: '4px 0' }}>{rf.desc}</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.78rem', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '0.35rem 0.55rem', color: '#0f172a' }}>
                    {rf.ex}
                  </div>
                </div>
              ))}
            </div>

            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>Visual Rule — Stop Value is Always Excluded:</strong> Think of <code>range(1, 6)</code> as "start at 1, stop the moment you touch 6" → generates <code>[1] → [2] → [3] → [4] → [5]</code> (6 is never included!).
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.8rem', marginTop: '1rem' }}>
              {RANGE_PROGRAMS.map((rp) => (
                <div key={rp.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.88rem' }}>{rp.title}</strong>
                  <CodeBlock title="range()" code={rp.code} language="python" />
                  <div style={{ background: '#0f172a', color: '#34d399', borderRadius: '6px', padding: '0.35rem 0.6rem', fontFamily: 'monospace', fontSize: '0.78rem' }}>
                    {rp.out}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d5_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Intro &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d5_for_range', 'd5_while_control')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: While Loop &amp; Controls <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: WHILE LOOP & LOOP CONTROL STATEMENTS (Topics 4, 5, 6, 7, 8) */}
      {activeTab === 'd5_while_control' && (
        <div>
          {/* Topic 4: Python While Loop */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={RefreshCw}
              title="Topic 4: Python while Loop"
              subtitle="Condition-driven loops: Initialization -> Condition Check -> Body -> Increment/Decrement."
            />
            <FlowchartStrip
              title="While Loop Condition Cycle"
              steps={['Initialize i = 1', 'Check: Condition True?', 'Run Loop Body', 'Update i += 1', 'Condition False -> Exit']}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.9rem' }}>
              {WHILE_LOOP_PROGRAMS.map((wp) => (
                <div key={wp.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{wp.title}</strong>
                  <CodeBlock title="while Loop" code={wp.code} language="python" />
                  <OutputTerminal output={wp.output} />
                  <div style={{ marginTop: '0.5rem', background: '#eff6ff', borderRadius: '7px', padding: '0.45rem 0.65rem', fontSize: '0.78rem', color: '#1e3a8a' }}>
                    <strong>Step Trace:</strong> {wp.trace}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 5: For Loop vs While Loop */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={GitBranch}
              title="Topic 5: For Loop vs While Loop (Comparison)"
              subtitle="How to choose the right loop for any Python problem."
              color="#7c3aed"
            />
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', border: '1px solid #cbd5e1' }}>
                <thead>
                  <tr style={{ background: '#1e3a8a', color: '#ffffff', textAlign: 'left' }}>
                    <th style={{ padding: '0.55rem 0.75rem' }}>Feature</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>for Loop</th>
                    <th style={{ padding: '0.55rem 0.75rem' }}>while Loop</th>
                  </tr>
                </thead>
                <tbody>
                  {FOR_VS_WHILE_ROWS.map(([feat, fDesc, wDesc], i) => (
                    <tr key={feat} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '0.55rem 0.75rem', fontWeight: 800, color: '#0f172a' }}>{feat}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{fDesc}</td>
                      <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{wDesc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Topics 6, 7, 8: break, continue, pass */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Shield}
              title="Topics 6, 7 & 8: break, continue, and pass"
              subtitle="Control loop exits, skip specific items, or keep clean placeholders."
              color="#d97706"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
              {[
                ['break', '#dc2626', 'Stops the entire loop immediately and jumps outside it.'],
                ['continue', '#2563eb', 'Skips only the remaining lines of the current turn and starts the next iteration.'],
                ['pass', '#475569', 'Does nothing—serves as an empty placeholder so Python does not complain.']
              ].map(([kw, col, desc]) => (
                <div key={kw} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: `4px solid ${col}`, borderRadius: '10px', padding: '0.85rem' }}>
                  <div style={{ fontFamily: 'monospace', fontWeight: 900, fontSize: '1.05rem', color: col }}>{kw}</div>
                  <div style={{ fontSize: '0.82rem', color: '#334155', marginTop: '4px', lineHeight: 1.5 }}>{desc}</div>
                </div>
              ))}
            </div>

            <strong style={{ color: '#b91c1c', fontSize: '0.94rem', display: 'block', marginBottom: '0.5rem' }}>Topic 6: break Examples</strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: '0.8rem', marginBottom: '1rem' }}>
              {BREAK_EXAMPLES.map((b) => (
                <div key={b.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ fontSize: '0.86rem', color: '#0f172a' }}>{b.title}</strong>
                  <CodeBlock title="break" code={b.code} language="python" />
                  <div style={{ background: '#0f172a', color: '#34d399', borderRadius: '6px', padding: '0.35rem 0.6rem', fontFamily: 'monospace', fontSize: '0.78rem' }}>{b.out}</div>
                </div>
              ))}
            </div>

            <strong style={{ color: '#1d4ed8', fontSize: '0.94rem', display: 'block', marginBottom: '0.5rem' }}>Topic 7: continue Examples</strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: '0.8rem', marginBottom: '1rem' }}>
              {CONTINUE_EXAMPLES.map((c) => (
                <div key={c.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ fontSize: '0.86rem', color: '#0f172a' }}>{c.title}</strong>
                  <CodeBlock title="continue" code={c.code} language="python" />
                  <div style={{ background: '#0f172a', color: '#34d399', borderRadius: '6px', padding: '0.35rem 0.6rem', fontFamily: 'monospace', fontSize: '0.78rem' }}>{c.out}</div>
                </div>
              ))}
            </div>

            <strong style={{ color: '#475569', fontSize: '0.94rem', display: 'block', marginBottom: '0.5rem' }}>Topic 8: pass Placeholder Example</strong>
            {PASS_EXAMPLES.map((p) => (
              <div key={p.title}>
                <CodeBlock title={p.title} code={p.code} language="python" />
                <OutputTerminal output={p.output} />
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d5_for_range')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: For Loop &amp; range()
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d5_while_control', 'd5_nested_iterative')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Nested Loops &amp; AI Workflows <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: NESTED LOOPS, COUNTERS, MENU APPS, AI LOOPS, ERRORS & SANDBOX (Topics 9–14 + Sandbox) */}
      {activeTab === 'd5_nested_iterative' && (
        <div>
          {/* Topic 9: Nested Loops */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Layers}
              title="Topic 9: Nested Loops (Loop Inside a Loop)"
              subtitle="Outer loop drives rows/tables; inner loop completes ALL its cycles for every single outer step."
            />
            <FlowchartStrip
              title="Nested Loop Iteration Visual (3 Outer x 3 Inner = 9 Cycles)"
              steps={['Outer r=1', 'Inner c=1, 2, 3 finishes', 'Outer r=2', 'Inner c=1, 2, 3 finishes', 'Outer r=3 -> Inner 1,2,3']}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem' }}>
              {NESTED_LOOP_PROGRAMS.map((np) => (
                <div key={np.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{np.title}</strong>
                  <CodeBlock title="Nested Loop" code={np.code} language="python" />
                  <OutputTerminal output={np.output} />
                </div>
              ))}
            </div>
          </div>

          {/* Topic 10 & 11: Loop Control with Conditions + Counter & Accumulator */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Cpu}
              title="Topics 10 & 11: Loops with Conditions, Counters & Accumulators"
              subtitle="Filter, count matches (+= 1), accumulate totals (+= val), and find highest/lowest without max()/min()."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              {LOOP_CONDITION_PROGRAMS.map((lc) => (
                <div key={lc.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.91rem' }}>{lc.title}</strong>
                  <CodeBlock title="Loop + if/else" code={lc.code} language="python" />
                  <OutputTerminal output={lc.output} />
                </div>
              ))}
            </div>

            {COUNTER_ACCUMULATOR_EXAMPLES.map((ca) => (
              <div key={ca.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.92rem' }}>{ca.title}</strong>
                <CodeBlock title="Counter & Accumulator" code={ca.code} language="python" />
                <OutputTerminal output={ca.output} />
                <div style={{ overflowX: 'auto', marginTop: '0.75rem' }}>
                  <table style={{ width: '100%', maxWidth: '520px', borderCollapse: 'collapse', fontSize: '0.8rem', border: '1px solid #cbd5e1' }}>
                    <thead>
                      <tr style={{ background: '#0f172a', color: '#ffffff' }}>
                        <th style={{ padding: '0.45rem' }}>Iteration</th>
                        <th style={{ padding: '0.45rem' }}>Salary (s)</th>
                        <th style={{ padding: '0.45rem' }}>staff_count</th>
                        <th style={{ padding: '0.45rem' }}>total_salary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ca.traceRows.map((row, idx) => (
                        <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f1f5f9', textAlign: 'center', fontFamily: 'monospace' }}>
                          {row.map((cell, ci) => <td key={ci} style={{ padding: '0.4rem', borderTop: '1px solid #e2e8f0' }}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {/* Topic 12 & 13: Menu-Driven Apps & Loops in AI */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={GitBranch}
              title="Topics 12 & 13: Menu-Driven Programs & Loops in AI Automation"
              subtitle="Combine while True + if-elif-else for interactive menus, and see how Agentic AI executes its task loop."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              {MENU_DRIVEN_EXAMPLES.map((m) => (
                <div key={m.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.91rem' }}>{m.title}</strong>
                  <CodeBlock title="while True Menu" code={m.code} language="python" />
                  <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '7px', padding: '0.45rem 0.65rem', fontSize: '0.79rem', color: '#78350f' }}>
                    {m.output}
                  </div>
                </div>
              ))}
            </div>

            <FlowchartStrip
              title="Topic 13: AI Agent Execution Loop Workflow"
              steps={['Start', 'Receive Task', 'Process Task', 'Check Result?', 'Repeat if Required', 'Stop + Human Check']}
              accent="#059669"
            />
            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>Stopping Conditions &amp; Human Supervision:</strong> Whether training an ML model (fixed epochs), cleaning datasets, or running an AI agent, loops MUST have a clear stopping condition (maximum turns or goal achieved) and human review before risky actions.
            </div>
          </div>

          {/* Topic 14: Common Beginner Errors */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={AlertTriangle}
              title="Topic 14: Common Beginner Loop Errors"
              subtitle="Spot infinite loops, off-by-one range limits, and counter reset bugs before they trip you up."
              color="#dc2626"
            />
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {DAY5_BEGINNER_ERRORS.map((err) => (
                <div key={err.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.93rem', display: 'block', marginBottom: '0.25rem' }}>{err.title}</strong>
                  <p style={{ margin: '0 0 0.6rem 0', fontSize: '0.82rem', color: '#475569' }}>
                    <strong>Why it fails:</strong> {err.why}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                    <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '0.75rem' }}>
                      <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#b91c1c', marginBottom: '0.3rem' }}>INCORRECT CODE</div>
                      <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: '0.81rem', color: '#7f1d1d', whiteSpace: 'pre-wrap' }}>{err.wrong}</pre>
                    </div>
                    <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.75rem' }}>
                      <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#15803d', marginBottom: '0.3rem' }}>CORRECTED CODE &amp; OUTPUT</div>
                      <pre style={{ margin: '0 0 0.45rem 0', fontFamily: 'monospace', fontSize: '0.81rem', color: '#14532d', whiteSpace: 'pre-wrap' }}>{err.fixed}</pre>
                      <div style={{ background: '#0f172a', color: '#34d399', padding: '0.35rem 0.6rem', borderRadius: '6px', fontFamily: 'monospace', fontSize: '0.78rem' }}>
                        Output: {err.output}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Day 5 Python Loop Sandbox */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Terminal}
              title="Interactive Python Loop Practice Lab"
              subtitle="Test for loops, range(), while loops, nested patterns, break/continue, and infinite-loop protection safely."
              color="#2563eb"
            />
            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>VS Code Workflow:</strong> Save your script (e.g., <code>loops.py</code>), press <strong>Ctrl+S</strong>, and execute <code>python loops.py</code> in Terminal (<strong>Ctrl+`</strong>). Our browser simulator also includes a built-in safety limit (2,000 steps) so accidental infinite loops stop safely.
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1rem 0' }}>
              {DAY5_SANDBOX_EXERCISES.map((ex) => (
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
                placeholder="e.g. 7"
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
                  onClick={() => handleCopy('d5_sandbox', sandboxCode)}
                  style={{ padding: '0.45rem 0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', fontSize: '0.81rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  {copiedId === 'd5_sandbox' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === 'd5_sandbox' ? 'Copied' : 'Copy for VS Code'}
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
            <button className="btn btn-outline" onClick={() => goSection('d5_while_control')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: While Loop &amp; Controls
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d5_nested_iterative', 'd5_practicals')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 120-Min Practicals <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL ACTIVITIES (120 MINUTES — 7 PRACTICALS) */}
      {activeTab === 'd5_practicals' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <SectionHeading
                icon={Terminal}
                title="Day 5 Practical Session (120 Minutes Total)"
                subtitle="Complete all 7 iterative programming labs. Try coding first before revealing any solution."
                color="#059669"
              />
              <div style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0', padding: '0.5rem 0.9rem', borderRadius: '10px', fontWeight: 800, fontSize: '0.85rem' }}>
                Completed: {donePracticals.length} / {DAY5_PRACTICALS.length} Labs
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.15rem', marginBottom: '1.5rem' }}>
            {DAY5_PRACTICALS.map((p) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d5_nested_iterative')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Nested Loops &amp; Practice
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d5_practicals', 'd5_assignment_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Assignment &amp; Mini Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: ASSIGNMENT, MINI PROJECT & INTERVIEW PREP */}
      {activeTab === 'd5_assignment_project' && (
        <div>
          {/* Mini Project */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Award}
              title={`Mini Project: ${DAY5_MINI_PROJECT.title}`}
              subtitle={DAY5_MINI_PROJECT.subtitle}
              color="#7c3aed"
            />
            <FlowchartStrip title="Program Execution Flowchart" steps={DAY5_MINI_PROJECT.flowchartSteps} accent="#7c3aed" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.9rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Inputs to Collect</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY5_MINI_PROJECT.requiredInputs.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>System Capabilities</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY5_MINI_PROJECT.systemBehaviors.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.4rem' }}>Deliverables (6)</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY5_MINI_PROJECT.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <OutputTerminal label="Sample Input (Fictional Students)" output={DAY5_MINI_PROJECT.sampleInput} />
              <OutputTerminal label="Expected Class Report" output={DAY5_MINI_PROJECT.expectedOutput} />
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Evaluation Criteria (Total 100%)</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.6rem' }}>
                {DAY5_MINI_PROJECT.rubric.map((r) => (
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
                <CodeBlock title="class_manager.py (Reference)" code={DAY5_MINI_PROJECT.referenceCode} language="python" />
                <div style={HIGHLIGHT_DEF_STYLE}>
                  <strong>Program Explanation:</strong> {DAY5_MINI_PROJECT.explanation}
                </div>
              </div>
            )}
          </div>

          {/* Daily Assignment */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={PenTool}
              title="Day 5 Daily Assignment (10 Descriptive + 10 Coding Exercises)"
              subtitle="Attempt each coding problem independently before opening hints or solutions."
              color="#d97706"
            />
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#0f172a', fontSize: '0.94rem', display: 'block', marginBottom: '0.45rem' }}>Part A: 10 Descriptive Questions</strong>
              <ol style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.85rem', color: '#334155', lineHeight: 1.65 }}>
                {DAY5_DESCRIPTIVE_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
              </ol>
            </div>

            <strong style={{ color: '#0f172a', fontSize: '0.94rem', display: 'block', marginBottom: '0.6rem' }}>
              Part B: 10 Coding Exercises
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.85rem', marginBottom: '1.15rem' }}>
              {DAY5_CODING_EXERCISES.map((ex) => {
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

            {/* LMS Assignment Submission Form */}
            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
              <strong style={{ display: 'block', color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.6rem' }}>
                Submit Day 5 Assignment &amp; Mini Project
              </strong>
              <input
                type="text"
                placeholder="Optional: GitHub / Google Drive link to class_manager.py, flowchart & screenshots"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.65rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={4}
                placeholder="Paste your class_manager.py code or descriptive answers here..."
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

          {/* 10 Beginner Interview Questions */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={HelpCircle}
              title="Interview Preparation: 10 Loop Q&As"
              subtitle="Expand each card to review clear beginner interview explanations."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {DAY5_INTERVIEW_QA.map((item, idx) => {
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
            <button className="btn btn-outline" onClick={() => goSection('d5_practicals')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Practical Activities
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d5_assignment_project', 'd5_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 20-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: 20-MCQ QUIZ, GLOSSARY & DAY 5 SUMMARY */}
      {activeTab === 'd5_quiz_summary' && (
        <div>
          {/* 20-MCQ Quiz */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={CheckCircle}
                title="Day 5 Interactive Quiz: 20 Loop Questions"
                subtitle="Answers stay hidden until you submit. Review mistakes with explanations or retry."
                color="#2563eb"
              />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY5_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY5_MCQS.length}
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
                    Review Incorrect Only ({DAY5_MCQS.length - quizScore})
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
              {DAY5_MCQS.map((item, qIdx) => {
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
                {answeredCount < DAY5_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY5_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY5_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY5_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY5_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY5_MCQS.length})
                </button>
              </div>
            )}
          </div>

          {/* 11. Python Glossary (15 Terms) */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={BookOpen}
                title="Python Glossary: 15 Loop & Iteration Terms"
                subtitle="Search and revise key terms introduced on Day 5."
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
              {DAY5_GLOSSARY.filter(g =>
                `${g.term} ${g.def}`.toLowerCase().includes(glossarySearch.trim().toLowerCase())
              ).map((g) => (
                <div key={g.term} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.88rem', display: 'block', marginBottom: '3px' }}>{g.term}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{g.def}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 12. Day 5 Summary */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Lightbulb}
              title="Day 5 Summary & Revision Notes"
              subtitle="Complete recap of for/while loops, range(), break/continue/pass, nested loops, and outcomes."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Takeaways &amp; Outcomes</strong>
                <ul style={{ margin: '0 0 0.5rem 0', paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY5_SUMMARY.takeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: '#1d4ed8', lineHeight: 1.5 }}>
                  {DAY5_SUMMARY.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Skills &amp; Commands Learned</strong>
                <ul style={{ margin: '0 0 0.5rem 0', paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY5_SUMMARY.skills.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', fontFamily: 'monospace', color: '#0f172a', lineHeight: 1.5 }}>
                  {DAY5_SUMMARY.commandsLearned.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#166534', display: 'block', marginBottom: '0.4rem' }}>Practicals Status (120 Mins)</strong>
                <ul style={{ margin: '0 0 0.55rem 0', paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#14532d', lineHeight: 1.55 }}>
                  {DAY5_SUMMARY.practicalsStatus.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <strong style={{ color: '#0f172a', fontSize: '0.82rem', display: 'block' }}>Completed in Checklist: {donePracticals.length} / {DAY5_PRACTICALS.length}</strong>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#991b1b', display: 'block', marginBottom: '0.4rem' }}>Common Mistakes to Avoid</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  {DAY5_SUMMARY.commonMistakes.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            </div>

            <CodeBlock title="Important Day 5 Loop Syntax" code={DAY5_SUMMARY.importantSyntax.join('\n')} language="python" />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Revision Notes:</strong>
              <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY5_SUMMARY.revisionNotes.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d5_assignment_project')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Mini Project
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d5_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d5_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d5_quiz_summary') ? 'Day 5 Completed' : 'Mark Day 5 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
