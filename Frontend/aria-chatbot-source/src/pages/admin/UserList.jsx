import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Search, Plus, ChevronRight, ShieldCheck, UserCheck, UserX, MoreVertical, Download, Filter } from 'lucide-react';
import { PageHeader, StatCard, StatusBadge, Badge, Avatar, EmptyState } from '../../components/ui';
import { users } from '../../data/mock';

export default function UserList() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('all');
  const [status, setStatus] = useState('all');

  const filtered = users.filter((u) => {
    const matchQ = !query || u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()) || u.id.toLowerCase().includes(query.toLowerCase());
    const matchR = role === 'all' || u.role === role;
    const matchS = status === 'all' || u.status === status;
    return matchQ && matchR && matchS;
  });

  return (
    <div>
      <PageHeader eyebrow="User Governance" icon={Users} title="User Management" subtitle="Manage accounts, roles, permissions and access."
        actions={<>
          <button className="btn-ghost"><Download size={15} /> Export</button>
          <Link to="/admin/users/roles" className="btn-primary"><ShieldCheck size={15} /> Roles & permissions</Link>
        </>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total users" value={users.length} icon={Users} color="plum" />
        <StatCard label="Active" value={users.filter((u) => u.status === 'active').length} icon={UserCheck} color="emerald" />
        <StatCard label="Suspended" value={users.filter((u) => u.status === 'suspended').length} icon={UserX} color="rose" />
        <StatCard label="Admins & agents" value={users.filter((u) => ['admin', 'agent'].includes(u.role)).length} icon={ShieldCheck} color="blush" />
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, email or ID…" className="input pl-10 py-2.5" />
          </div>
          <div className="flex items-center gap-2">
            <select value={role} onChange={(e) => setRole(e.target.value)} className="text-sm rounded-xl border border-plum-200 bg-white px-3 py-2.5 text-plum-600 focus:outline-none">
              <option value="all">All roles</option><option value="user">User</option><option value="agent">Agent</option><option value="admin">Admin</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="text-sm rounded-xl border border-plum-200 bg-white px-3 py-2.5 text-plum-600 focus:outline-none">
              <option value="all">All status</option><option value="active">Active</option><option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-plum-100">
                <th className="table-head">User</th>
                <th className="table-head">Role</th>
                <th className="table-head">Plan</th>
                <th className="table-head">Status</th>
                <th className="table-head">Activity</th>
                <th className="table-head">Joined</th>
                <th className="table-head"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u.id}
                  className="border-b border-plum-50 hover:bg-plum-50/40 transition group">
                  <td className="table-cell">
                    <Link to={`/admin/users/${u.id}`} className="flex items-center gap-3">
                      <Avatar name={u.name} size="sm" color={u.role === 'admin' ? 'plum' : u.role === 'agent' ? 'sky' : 'blush'} />
                      <div>
                        <p className="font-semibold text-plum-800 group-hover:text-blush-600 transition">{u.name}</p>
                        <p className="text-[11px] text-plum-400">{u.email}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="table-cell"><Badge tone={u.role === 'admin' ? 'plum' : u.role === 'agent' ? 'sky' : 'slate'}>{u.role}</Badge></td>
                  <td className="table-cell text-plum-600">{u.plan}</td>
                  <td className="table-cell"><StatusBadge status={u.status} /></td>
                  <td className="table-cell">
                    <div className="text-[11px] text-plum-500">{u.conversations} chats · {u.tickets} tickets</div>
                    <div className="text-[10px] text-plum-400">Last: {new Date(u.lastActive).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                  </td>
                  <td className="table-cell text-plum-500 text-xs">{new Date(u.joined).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</td>
                  <td className="table-cell"><Link to={`/admin/users/${u.id}`} className="p-1.5 rounded-lg hover:bg-blush-50 text-plum-300 hover:text-blush-500 inline-flex"><ChevronRight size={16} /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <EmptyState icon={Users} title="No users found" desc="Try adjusting your filters." />}
        <div className="flex items-center justify-between mt-4 text-xs text-plum-400">
          <span>Showing {filtered.length} of {users.length} users</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-lg bg-plum-50 text-plum-500">Prev</button>
            <button className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blush-500 to-plum-500 text-white">1</button>
            <button className="px-3 py-1.5 rounded-lg bg-plum-50 text-plum-500">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
