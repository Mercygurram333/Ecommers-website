import React, { useMemo } from 'react'

export default function Filters({ allCategories, q, setQ, sort, setSort, selectedCategories, toggleCategory }){
  const categories = useMemo(()=>allCategories || [], [allCategories])
  return (
    <div className="filters-row">
      <input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products..." />
      <select className="sort" value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="relevance">Relevance</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="rating">Rating</option>
        <option value="name">Name (A–Z)</option>
      </select>
      <div className="category-filters">
        {categories.map(cat=> (
          <label key={cat} className="cat-label">
            <input type="checkbox" checked={selectedCategories.has(cat)} onChange={()=>toggleCategory(cat)} /> {cat}
          </label>
        ))}
      </div>
    </div>
  )
}
