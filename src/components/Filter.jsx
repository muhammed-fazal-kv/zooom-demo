
export default function Filter({ categories, selected, onChange, search, onSearch }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '20px',
        flexWrap: 'wrap',
      }}
    >
      {/* Dropdown for category filter */}
      <select
        value={selected || ''}
        onChange={(e) => onChange(e.target.value || null)}
        style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            Category {cat}
          </option>
        ))}
      </select>

      {/* Search   */}
      <input
        type="text"
        placeholder="Search by city or address..."
        value={search}
        onChange={(e) => onSearch && onSearch(e.target.value)} // safe call
        style={{
          padding: '8px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          minWidth: '200px',
        }}
      />
    </div>
  );
}