import React from 'react';
import { ArrowRight, Scale, CheckCircle2, XCircle } from 'lucide-react';

/**
 * Clean, responsive visual diagrams & accounting tables for "Before Tally – Accounting Fundamentals"
 */
export default function BeforeTallyVisuals({ diagram }) {
  if (!diagram) return null;

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '16px',
      padding: '1.5rem',
      marginBottom: '1.75rem',
      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem',
        paddingBottom: '0.75rem',
        borderBottom: '1px solid #f1f5f9',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
          📊 {diagram.title}
        </h4>
        <span style={{
          fontSize: '0.72rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          background: '#ecfdf5',
          color: '#047857',
          padding: '3px 10px',
          borderRadius: '20px',
          border: '1px solid #a7f3d0'
        }}>
          Visual Illustration
        </span>
      </div>

      {/* 1. FLOW DIAGRAM */}
      {diagram.type === 'flow' && Array.isArray(diagram.steps) && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '0.85rem',
          alignItems: 'stretch'
        }}>
          {diagram.steps.map((st, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                flex: 1,
                background: `${st.color || '#2563eb'}0d`,
                border: `1.5px solid ${st.color || '#2563eb'}40`,
                borderRadius: '12px',
                padding: '1rem',
                height: '100%'
              }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: st.color || '#1e40af', marginBottom: '4px' }}>
                  {st.label}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#334155', lineHeight: 1.45, fontWeight: 600 }}>
                  {st.sub}
                </div>
              </div>
              {idx < diagram.steps.length - 1 && (
                <ArrowRight size={18} color="#94a3b8" className="hide-mobile" style={{ flexShrink: 0 }} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* 2. COMPARISON CARDS */}
      {diagram.type === 'comparison' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem'
        }}>
          <div style={{ background: '#f8fafc', border: '1.5px solid #cbd5e1', borderRadius: '12px', padding: '1.15rem' }}>
            <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.96rem', marginBottom: '0.75rem' }}>
              {diagram.leftTitle}
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.15rem', color: '#334155', fontSize: '0.88rem', lineHeight: 1.7 }}>
              {(diagram.leftItems || []).map((item, i) => (
                <li key={i} style={{ marginBottom: '4px' }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: '12px', padding: '1.15rem' }}>
            <div style={{ fontWeight: 800, color: '#065f46', fontSize: '0.96rem', marginBottom: '0.75rem' }}>
              {diagram.rightTitle}
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.15rem', color: '#14532d', fontSize: '0.88rem', lineHeight: 1.7 }}>
              {(diagram.rightItems || []).map((item, i) => (
                <li key={i} style={{ marginBottom: '4px' }}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 3. MULTI CARDS */}
      {diagram.type === 'cards' && Array.isArray(diagram.cards) && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '0.9rem'
        }}>
          {diagram.cards.map((card, i) => (
            <div key={i} style={{
              background: '#f8fafc',
              border: `1.5px solid ${card.color || '#2563eb'}35`,
              borderTop: `4px solid ${card.color || '#2563eb'}`,
              borderRadius: '12px',
              padding: '1rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', gap: '6px' }}>
                <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>{card.title}</strong>
                {card.badge && (
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    background: `${card.color || '#2563eb'}18`,
                    color: card.color || '#2563eb',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    whiteSpace: 'nowrap'
                  }}>
                    {card.badge}
                  </span>
                )}
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* 4. TABLE */}
      {diagram.type === 'table' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #cbd5e1' }}>
                {(diagram.headers || []).map((h, i) => (
                  <th key={i} style={{ textAlign: 'left', padding: '0.75rem 0.9rem', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(diagram.rows || []).map((row, rIdx) => {
                const isLastTotal = rIdx === diagram.rows.length - 1 && String(row[0] || '').toUpperCase().includes('TOTAL');
                return (
                  <tr key={rIdx} style={{
                    borderBottom: '1px solid #e2e8f0',
                    background: isLastTotal ? '#ecfdf5' : (rIdx % 2 === 1 ? '#f8fafc' : '#ffffff'),
                    fontWeight: isLastTotal ? 800 : 500
                  }}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ padding: '0.7rem 0.9rem', color: isLastTotal ? '#065f46' : '#334155', lineHeight: 1.45 }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* 5. ACCOUNTING EQUATION SCALE */}
      {diagram.type === 'equation' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8',
              padding: '6px 16px', borderRadius: '24px', fontWeight: 800, fontSize: '0.86rem'
            }}>
              <Scale size={16} /> Assets ({diagram.left?.total}) = Liabilities ({diagram.rightA?.total}) + Capital ({diagram.rightB?.total})
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div style={{ background: '#eff6ff', border: '1.5px solid #93c5fd', borderRadius: '12px', padding: '1rem' }}>
              <div style={{ fontWeight: 800, color: '#1e40af', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{diagram.left?.label}</div>
              {(diagram.left?.items || []).map((it, idx) => (
                <div key={idx} style={{ fontSize: '0.86rem', color: '#1e293b', padding: '3px 0' }}>• {it}</div>
              ))}
              <div style={{ marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px dashed #93c5fd', fontWeight: 800, color: '#1e3a8a' }}>
                Total = {diagram.left?.total}
              </div>
            </div>
            <div style={{ background: '#fef3c7', border: '1.5px solid #fcd34d', borderRadius: '12px', padding: '1rem' }}>
              <div style={{ fontWeight: 800, color: '#92400e', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{diagram.rightA?.label}</div>
              {(diagram.rightA?.items || []).map((it, idx) => (
                <div key={idx} style={{ fontSize: '0.86rem', color: '#451a03', padding: '3px 0' }}>• {it}</div>
              ))}
              <div style={{ marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px dashed #f59e0b', fontWeight: 800, color: '#78350f' }}>
                Total = {diagram.rightA?.total}
              </div>
            </div>
            <div style={{ background: '#ecfdf5', border: '1.5px solid #6ee7b7', borderRadius: '12px', padding: '1rem' }}>
              <div style={{ fontWeight: 800, color: '#065f46', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{diagram.rightB?.label}</div>
              {(diagram.rightB?.items || []).map((it, idx) => (
                <div key={idx} style={{ fontSize: '0.86rem', color: '#064e3b', padding: '3px 0' }}>• {it}</div>
              ))}
              <div style={{ marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px dashed #34d399', fontWeight: 800, color: '#065f46' }}>
                Total = {diagram.rightB?.total}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. THREE GOLDEN RULES CHART */}
      {diagram.type === 'golden_rules' && Array.isArray(diagram.rules) && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' }}>
          {diagram.rules.map((r, i) => (
            <div key={i} style={{
              background: '#ffffff',
              border: `2px solid ${r.color}`,
              borderRadius: '14px',
              overflow: 'hidden'
            }}>
              <div style={{ background: r.color, color: '#ffffff', padding: '0.75rem 1rem' }}>
                <div style={{ fontWeight: 800, fontSize: '1rem' }}>{r.type}</div>
                <div style={{ fontSize: '0.78rem', opacity: 0.9 }}>{r.focus}</div>
              </div>
              <div style={{ padding: '1rem' }}>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '0.6rem 0.75rem', borderRadius: '8px', marginBottom: '0.6rem', fontSize: '0.86rem', color: '#166534', fontWeight: 700 }}>
                  🟢 Dr: {r.dr}
                </div>
                <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', padding: '0.6rem 0.75rem', borderRadius: '8px', fontSize: '0.86rem', color: '#9a3412', fontWeight: 700 }}>
                  🟠 Cr: {r.cr}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 7. T-ACCOUNT FORMAT */}
      {diagram.type === 't_account' && (
        <div style={{ border: '2px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden' }}>
          <div style={{
            background: '#0f172a', color: '#ffffff', padding: '0.65rem 1rem',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 800, fontSize: '0.92rem'
          }}>
            <span style={{ color: '#93c5fd' }}>Dr. (LEFT)</span>
            <span>{diagram.accountName}</span>
            <span style={{ color: '#fca5a5' }}>Cr. (RIGHT)</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            <div style={{ borderRight: '2px solid #cbd5e1', padding: '0.85rem', background: '#f8fafc' }}>
              <div style={{ fontWeight: 800, color: '#1e40af', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Debit Side</div>
              {(diagram.drItems || []).map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', padding: '6px 0', borderBottom: '1px dashed #e2e8f0', gap: '8px' }}>
                  <span><strong>{item.date}</strong> {item.desc}</span>
                  <strong style={{ color: '#0f172a', whiteSpace: 'nowrap' }}>{item.amt}</strong>
                </div>
              ))}
            </div>
            <div style={{ padding: '0.85rem', background: '#ffffff' }}>
              <div style={{ fontWeight: 800, color: '#9a3412', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Credit Side</div>
              {(diagram.crItems || []).map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', padding: '6px 0', borderBottom: '1px dashed #e2e8f0', gap: '8px' }}>
                  <span><strong>{item.date}</strong> {item.desc}</span>
                  <strong style={{ color: '#0f172a', whiteSpace: 'nowrap' }}>{item.amt}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 8. JOURNAL ENTRIES TABLE */}
      {diagram.type === 'journal' && Array.isArray(diagram.entries) && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', border: '1px solid #cbd5e1' }}>
            <thead>
              <tr style={{ background: '#0f172a', color: '#ffffff' }}>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'left', width: '110px' }}>Date</th>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'left' }}>Particulars</th>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'center', width: '55px' }}>L.F.</th>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'right', width: '110px' }}>Debit (₹)</th>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'right', width: '110px' }}>Credit (₹)</th>
              </tr>
            </thead>
            <tbody>
              {diagram.entries.map((entry, idx) => (
                <React.Fragment key={idx}>
                  {(entry.drLines || []).map((dr, dIdx) => (
                    <tr key={`dr-${idx}-${dIdx}`} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                      <td style={{ padding: '0.55rem 0.8rem', color: '#475569', fontWeight: 700, verticalAlign: 'top' }}>
                        {dIdx === 0 ? entry.date : ''}
                      </td>
                      <td style={{ padding: '0.55rem 0.8rem', color: '#1e40af', fontWeight: 700 }}>{dr.account}</td>
                      <td style={{ padding: '0.55rem 0.8rem', textAlign: 'center', color: '#64748b' }}>{dr.lf}</td>
                      <td style={{ padding: '0.55rem 0.8rem', textAlign: 'right', fontWeight: 800, color: '#0f172a' }}>{dr.amount}</td>
                      <td style={{ padding: '0.55rem 0.8rem', textAlign: 'right', color: '#94a3b8' }}>—</td>
                    </tr>
                  ))}
                  {(entry.crLines || []).map((cr, cIdx) => (
                    <tr key={`cr-${idx}-${cIdx}`} style={{ background: idx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                      <td style={{ padding: '0.45rem 0.8rem' }}></td>
                      <td style={{ padding: '0.45rem 0.8rem 0.45rem 2.2rem', color: '#047857', fontWeight: 700 }}>{cr.account}</td>
                      <td style={{ padding: '0.45rem 0.8rem', textAlign: 'center', color: '#64748b' }}>{cr.lf}</td>
                      <td style={{ padding: '0.45rem 0.8rem', textAlign: 'right', color: '#94a3b8' }}>—</td>
                      <td style={{ padding: '0.45rem 0.8rem', textAlign: 'right', fontWeight: 800, color: '#0f172a' }}>{cr.amount}</td>
                    </tr>
                  ))}
                  {entry.narration && (
                    <tr style={{ background: idx % 2 === 0 ? '#ffffff' : '#f8fafc', borderBottom: '1.5px solid #cbd5e1' }}>
                      <td style={{ padding: '0.35rem 0.8rem' }}></td>
                      <td colSpan={4} style={{ padding: '0.35rem 0.8rem 0.65rem', color: '#64748b', fontStyle: 'italic', fontSize: '0.82rem' }}>
                        {entry.narration}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 9. FULL LEDGER T-ACCOUNT */}
      {diagram.type === 'ledger' && (
        <div style={{ border: '2px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden' }}>
          <div style={{
            background: '#064e3b', color: '#ffffff', padding: '0.65rem 1rem',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 800, fontSize: '0.92rem'
          }}>
            <span>Dr.</span>
            <span>{diagram.accountName}</span>
            <span>Cr.</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {/* Debit side */}
            <div style={{ borderRight: '2px solid #cbd5e1', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ background: '#ecfdf5', borderBottom: '1px solid #a7f3d0', color: '#065f46' }}>
                    <th style={{ padding: '0.5rem', textAlign: 'left' }}>Date</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left' }}>Particulars</th>
                    <th style={{ padding: '0.5rem', textAlign: 'right' }}>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {(diagram.drRows || []).map((r, i) => (
                    <tr key={i} style={{ borderBottom: '1px dashed #e2e8f0' }}>
                      <td style={{ padding: '0.5rem', color: '#64748b', whiteSpace: 'nowrap' }}>{r.date}</td>
                      <td style={{ padding: '0.5rem', color: '#0f172a', fontWeight: 600 }}>{r.particulars}</td>
                      <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 700, color: '#0f172a' }}>{r.amt}</td>
                    </tr>
                  ))}
                  <tr style={{ background: '#f1f5f9', fontWeight: 800, borderTop: '2px solid #94a3b8' }}>
                    <td colSpan={2} style={{ padding: '0.55rem' }}>Total</td>
                    <td style={{ padding: '0.55rem', textAlign: 'right' }}>{diagram.totalDr}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* Credit side */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ background: '#fff7ed', borderBottom: '1px solid #fed7aa', color: '#9a3412' }}>
                    <th style={{ padding: '0.5rem', textAlign: 'left' }}>Date</th>
                    <th style={{ padding: '0.5rem', textAlign: 'left' }}>Particulars</th>
                    <th style={{ padding: '0.5rem', textAlign: 'right' }}>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {(diagram.crRows || []).map((r, i) => (
                    <tr key={i} style={{ borderBottom: '1px dashed #e2e8f0' }}>
                      <td style={{ padding: '0.5rem', color: '#64748b', whiteSpace: 'nowrap' }}>{r.date}</td>
                      <td style={{ padding: '0.5rem', color: '#0f172a', fontWeight: 600 }}>{r.particulars}</td>
                      <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 700, color: '#0f172a' }}>{r.amt}</td>
                    </tr>
                  ))}
                  <tr style={{ background: '#f1f5f9', fontWeight: 800, borderTop: '2px solid #94a3b8' }}>
                    <td colSpan={2} style={{ padding: '0.55rem' }}>Total</td>
                    <td style={{ padding: '0.55rem', textAlign: 'right' }}>{diagram.totalCr}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 10. GST SPLIT FLOW */}
      {diagram.type === 'gst_flow' && (
        <div>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={{
              background: '#0f172a', color: '#ffffff', padding: '6px 18px',
              borderRadius: '20px', fontSize: '0.88rem', fontWeight: 800
            }}>
              Sample Supply: {diagram.baseAmount}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: '12px', padding: '1.15rem' }}>
              <div style={{ fontWeight: 800, color: '#065f46', fontSize: '0.96rem' }}>{diagram.intra?.title}</div>
              <div style={{ fontSize: '0.82rem', color: '#15803d', marginBottom: '0.75rem' }}>{diagram.intra?.subtitle}</div>
              {(diagram.intra?.taxes || []).map((t, i) => (
                <div key={i} style={{ background: '#ffffff', padding: '6px 10px', borderRadius: '8px', border: '1px solid #bbf7d0', marginBottom: '6px', fontSize: '0.86rem', fontWeight: 700, color: '#166534' }}>
                  {t}
                </div>
              ))}
              <div style={{ marginTop: '0.6rem', fontWeight: 800, color: '#065f46', fontSize: '0.9rem' }}>{diagram.intra?.totalTax}</div>
              <div style={{ fontWeight: 900, color: '#047857', fontSize: '0.95rem' }}>{diagram.intra?.grandTotal}</div>
            </div>

            <div style={{ background: '#eff6ff', border: '1.5px solid #93c5fd', borderRadius: '12px', padding: '1.15rem' }}>
              <div style={{ fontWeight: 800, color: '#1e3a8a', fontSize: '0.96rem' }}>{diagram.inter?.title}</div>
              <div style={{ fontSize: '0.82rem', color: '#1d4ed8', marginBottom: '0.75rem' }}>{diagram.inter?.subtitle}</div>
              {(diagram.inter?.taxes || []).map((t, i) => (
                <div key={i} style={{ background: '#ffffff', padding: '6px 10px', borderRadius: '8px', border: '1px solid #bfdbfe', marginBottom: '6px', fontSize: '0.86rem', fontWeight: 700, color: '#1e40af' }}>
                  {t}
                </div>
              ))}
              <div style={{ marginTop: '0.6rem', fontWeight: 800, color: '#1e3a8a', fontSize: '0.9rem' }}>{diagram.inter?.totalTax}</div>
              <div style={{ fontWeight: 900, color: '#1d4ed8', fontSize: '0.95rem' }}>{diagram.inter?.grandTotal}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
