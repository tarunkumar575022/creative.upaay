import React, { useState } from 'react';
export default function FilterBar() {
const [search, setSearch] = useState('');
return (
<div className="flex gap-4">
<input
type="text"
value={search}
onChange={(e) => setSearch(e.target.value)}
placeholder="Search tasks..."
className="border rounded px-3 py-2 w-64"
/>
<select className="border rounded px-3 py-2">
<option value="">All Priorities</option>
<option value="High">High</option>
<option value="Medium">Medium</option>
<option value="Low">Low</option>
</select>
</div>
);
}
