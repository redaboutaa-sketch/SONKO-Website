import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  useListLeads,
  getListLeadsQueryKey,
  updateLeadStatus,
} from '@workspace/api-client-react';
import type { LeadRecord } from '@workspace/api-client-react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type Status = 'received' | 'in_progress' | 'completed';

const STATUS_LABELS: Record<Status, string> = {
  received: 'Received',
  in_progress: 'In Progress',
  completed: 'Completed',
};

const STATUS_COLORS: Record<Status, React.CSSProperties> = {
  received: { background: '#FEF3C7', color: '#92400E', border: '1px solid #FDE68A' },
  in_progress: { background: '#DBEAFE', color: '#1E40AF', border: '1px solid #BFDBFE' },
  completed: { background: '#D1FAE5', color: '#065F46', border: '1px solid #A7F3D0' },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function authHeaders(password: string) {
  return { Authorization: `Bearer ${password}` };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function exportCSV(leads: LeadRecord[]) {
  const headers = [
    'ID', 'Date', 'Company', 'Contact', 'Email', 'Phone',
    'Country', 'Products', 'Qty', 'Destination', 'Delivery Date',
    'Message', 'Language', 'Status',
  ];
  const rows = leads.map((l) => [
    l.id,
    new Date(l.createdAt).toISOString(),
    l.company,
    l.contactName,
    l.email,
    l.phone ?? '',
    l.country,
    l.products,
    l.estimatedQuantity ?? '',
    l.destination ?? '',
    l.preferredDeliveryDate ?? '',
    (l.message ?? '').replace(/\n/g, ' '),
    l.language,
    l.submissionStatus,
  ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `sonko-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

// ---------------------------------------------------------------------------
// Login screen
// ---------------------------------------------------------------------------
function LoginScreen({ onLogin }: { onLogin: (pw: string) => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/rfq/leads', {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        sessionStorage.setItem('admin_pw', password);
        onLogin(password);
      } else if (res.status === 401) {
        setError('Incorrect password.');
      } else {
        setError('Server error. Please try again.');
      }
    } catch {
      setError('Could not reach the server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#F7F7F7',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      <div style={{
        background: '#fff',
        border: '1px solid #E5E5E5',
        borderRadius: 8,
        padding: '48px 40px',
        width: '100%',
        maxWidth: 400,
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{
            width: 40, height: 4,
            background: '#E31E24',
            borderRadius: 2,
            marginBottom: 20,
          }} />
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, color: '#111' }}>
            SONKO Admin
          </h1>
          <p style={{ margin: '8px 0 0', color: '#888', fontSize: 14 }}>
            Sign in to view lead submissions
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontWeight: 500, fontSize: 13, color: '#333', marginBottom: 6 }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            required
            style={{
              width: '100%',
              padding: '11px 14px',
              border: '1px solid #E5E5E5',
              borderRadius: 4,
              fontSize: 15,
              outline: 'none',
              boxSizing: 'border-box',
              fontFamily: 'inherit',
            }}
          />
          {error && (
            <p style={{ color: '#E31E24', fontSize: 13, margin: '10px 0 0' }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            style={{
              marginTop: 20,
              width: '100%',
              padding: '12px',
              background: '#E31E24',
              color: '#fff',
              border: 'none',
              borderRadius: 4,
              fontSize: 15,
              fontWeight: 600,
              cursor: loading || !password ? 'not-allowed' : 'pointer',
              opacity: loading || !password ? 0.7 : 1,
              fontFamily: 'inherit',
            }}
          >
            {loading ? 'Checking…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Status badge
// ---------------------------------------------------------------------------
function StatusBadge({ status }: { status: string }) {
  const s = status as Status;
  const style = STATUS_COLORS[s] ?? { background: '#F3F4F6', color: '#374151', border: '1px solid #E5E7EB' };
  return (
    <span style={{
      ...style,
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 600,
      whiteSpace: 'nowrap',
    }}>
      {STATUS_LABELS[s] ?? status}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Status selector dropdown
// ---------------------------------------------------------------------------
function StatusSelector({
  lead,
  password,
  onUpdated,
}: {
  lead: LeadRecord;
  password: string;
  onUpdated: (updated: LeadRecord) => void;
}) {
  const [loading, setLoading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as Status;
    if (newStatus === lead.submissionStatus) return;
    setLoading(true);
    try {
      const updated = await updateLeadStatus(
        lead.id,
        { submissionStatus: newStatus },
        { headers: authHeaders(password) },
      );
      onUpdated(updated);
    } catch {
      alert('Failed to update status. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <select
      value={lead.submissionStatus}
      onChange={handleChange}
      disabled={loading}
      style={{
        padding: '4px 8px',
        border: '1px solid #E5E5E5',
        borderRadius: 4,
        fontSize: 12,
        fontFamily: 'inherit',
        cursor: loading ? 'wait' : 'pointer',
        background: '#fff',
      }}
    >
      <option value="received">Received</option>
      <option value="in_progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>
  );
}

// ---------------------------------------------------------------------------
// Expandable detail row
// ---------------------------------------------------------------------------
function DetailRow({ lead }: { lead: LeadRecord }) {
  return (
    <tr>
      <td colSpan={7} style={{
        padding: '0 16px 16px 16px',
        background: '#FAFAFA',
        borderBottom: '1px solid #F0F0F0',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '12px 24px',
          fontSize: 13,
          paddingTop: 12,
        }}>
          {lead.phone && (
            <div>
              <span style={{ color: '#888', fontWeight: 500 }}>Phone: </span>
              <a href={`tel:${lead.phone}`} style={{ color: '#111' }}>{lead.phone}</a>
            </div>
          )}
          {lead.estimatedQuantity && (
            <div>
              <span style={{ color: '#888', fontWeight: 500 }}>Qty: </span>
              {lead.estimatedQuantity}
            </div>
          )}
          {lead.destination && (
            <div>
              <span style={{ color: '#888', fontWeight: 500 }}>Destination: </span>
              {lead.destination}
            </div>
          )}
          {lead.preferredDeliveryDate && (
            <div>
              <span style={{ color: '#888', fontWeight: 500 }}>Delivery: </span>
              {lead.preferredDeliveryDate}
            </div>
          )}
          {lead.message && (
            <div style={{ gridColumn: '1 / -1' }}>
              <span style={{ color: '#888', fontWeight: 500 }}>Message: </span>
              <span style={{ whiteSpace: 'pre-wrap' }}>{lead.message}</span>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

// ---------------------------------------------------------------------------
// Main inbox
// ---------------------------------------------------------------------------
function LeadsInbox({ password, onLogout }: { password: string; onLogout: () => void }) {
  const queryClient = useQueryClient();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [updatingIds, setUpdatingIds] = useState<Set<number>>(new Set());

  const { data, isLoading, isError, refetch } = useListLeads({
    request: { headers: authHeaders(password) },
  });

  const handleLeadUpdated = useCallback((updated: LeadRecord) => {
    queryClient.setQueryData(getListLeadsQueryKey(), (old: typeof data) => {
      if (!old) return old;
      return {
        ...old,
        leads: old.leads.map((l) => (l.id === updated.id ? updated : l)),
      };
    });
    setUpdatingIds((ids) => {
      const next = new Set(ids);
      next.delete(updated.id);
      return next;
    });
  }, [queryClient]);

  const leads = data?.leads ?? [];
  const filtered = filterStatus === 'all'
    ? leads
    : leads.filter((l) => l.submissionStatus === filterStatus);

  const counts = {
    all: leads.length,
    received: leads.filter((l) => l.submissionStatus === 'received').length,
    in_progress: leads.filter((l) => l.submissionStatus === 'in_progress').length,
    completed: leads.filter((l) => l.submissionStatus === 'completed').length,
  };

  const cell: React.CSSProperties = {
    padding: '12px 16px',
    borderBottom: '1px solid #F0F0F0',
    fontSize: 13,
    color: '#333',
    verticalAlign: 'middle',
  };

  const headerCell: React.CSSProperties = {
    padding: '10px 16px',
    fontWeight: 600,
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    borderBottom: '2px solid #E5E5E5',
    background: '#FAFAFA',
    whiteSpace: 'nowrap' as const,
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F7F7F7', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Top bar */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #E5E5E5',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 56,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 3, height: 20, background: '#E31E24', borderRadius: 2 }} />
          <span style={{ fontWeight: 700, fontSize: 16, color: '#111' }}>SONKO Leads Inbox</span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={() => data && exportCSV(filtered)}
            disabled={!data || filtered.length === 0}
            style={{
              padding: '7px 16px',
              background: '#fff',
              border: '1px solid #E5E5E5',
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 500,
              cursor: filtered.length === 0 ? 'not-allowed' : 'pointer',
              opacity: filtered.length === 0 ? 0.5 : 1,
              color: '#333',
              fontFamily: 'inherit',
            }}
          >
            Export CSV
          </button>
          <button
            onClick={onLogout}
            style={{
              padding: '7px 16px',
              background: '#fff',
              border: '1px solid #E5E5E5',
              borderRadius: 4,
              fontSize: 13,
              color: '#666',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      <div style={{ padding: '24px', maxWidth: 1400, margin: '0 auto' }}>
        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {(['all', 'received', 'in_progress', 'completed'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                border: '1px solid',
                borderColor: filterStatus === s ? '#111' : '#E5E5E5',
                background: filterStatus === s ? '#111' : '#fff',
                color: filterStatus === s ? '#fff' : '#555',
                fontSize: 13,
                fontWeight: filterStatus === s ? 600 : 400,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {s === 'all' ? 'All' : STATUS_LABELS[s]}
              {' '}
              <span style={{ opacity: 0.7 }}>({counts[s]})</span>
            </button>
          ))}
          <button
            onClick={() => refetch()}
            style={{
              marginLeft: 'auto',
              padding: '6px 14px',
              borderRadius: 4,
              border: '1px solid #E5E5E5',
              background: '#fff',
              color: '#555',
              fontSize: 13,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            ↻ Refresh
          </button>
        </div>

        {/* Table */}
        <div style={{
          background: '#fff',
          border: '1px solid #E5E5E5',
          borderRadius: 8,
          overflow: 'hidden',
        }}>
          {isLoading && (
            <div style={{ padding: 48, textAlign: 'center', color: '#888', fontSize: 14 }}>
              Loading leads…
            </div>
          )}
          {isError && (
            <div style={{ padding: 48, textAlign: 'center', color: '#E31E24', fontSize: 14 }}>
              Failed to load leads. Check your connection and try refreshing.
            </div>
          )}
          {!isLoading && !isError && filtered.length === 0 && (
            <div style={{ padding: 48, textAlign: 'center', color: '#888', fontSize: 14 }}>
              {leads.length === 0 ? 'No submissions yet.' : 'No leads match this filter.'}
            </div>
          )}
          {!isLoading && !isError && filtered.length > 0 && (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={headerCell}>Date</th>
                    <th style={headerCell}>Company</th>
                    <th style={headerCell}>Contact</th>
                    <th style={headerCell}>Country</th>
                    <th style={headerCell}>Products</th>
                    <th style={headerCell}>Status</th>
                    <th style={headerCell}></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((lead) => {
                    const isExpanded = expandedId === lead.id;
                    return (
                      <>
                        <tr
                          key={lead.id}
                          style={{
                            background: isExpanded ? '#FAFAFA' : '#fff',
                            cursor: 'pointer',
                          }}
                          onClick={() => setExpandedId(isExpanded ? null : lead.id)}
                        >
                          <td style={{ ...cell, whiteSpace: 'nowrap', color: '#888', fontSize: 12 }}>
                            {formatDate(String(lead.createdAt))}
                          </td>
                          <td style={{ ...cell, fontWeight: 600, color: '#111' }}>
                            {lead.company}
                          </td>
                          <td style={cell}>
                            <div>{lead.contactName}</div>
                            <a
                              href={`mailto:${lead.email}`}
                              style={{ color: '#888', fontSize: 12, textDecoration: 'none' }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              {lead.email}
                            </a>
                          </td>
                          <td style={cell}>{lead.country}</td>
                          <td style={{
                            ...cell,
                            maxWidth: 240,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}>
                            {lead.products}
                          </td>
                          <td style={cell} onClick={(e) => e.stopPropagation()}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <StatusBadge status={lead.submissionStatus} />
                            </div>
                          </td>
                          <td style={{ ...cell, textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                            <StatusSelector
                              lead={lead}
                              password={password}
                              onUpdated={handleLeadUpdated}
                            />
                          </td>
                        </tr>
                        {isExpanded && <DetailRow key={`detail-${lead.id}`} lead={lead} />}
                      </>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer count */}
        {!isLoading && !isError && filtered.length > 0 && (
          <p style={{ marginTop: 12, fontSize: 12, color: '#aaa', textAlign: 'right' }}>
            Showing {filtered.length} of {leads.length} leads
          </p>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page entry point
// ---------------------------------------------------------------------------
export default function AdminPage() {
  const stored = sessionStorage.getItem('admin_pw');
  const [password, setPassword] = useState<string | null>(stored);

  function handleLogin(pw: string) {
    setPassword(pw);
  }

  function handleLogout() {
    sessionStorage.removeItem('admin_pw');
    setPassword(null);
  }

  if (!password) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <LeadsInbox password={password} onLogout={handleLogout} />;
}
