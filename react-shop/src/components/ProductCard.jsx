import React from 'react'

function generatePlaceholder(category, title){
  const bg = '#f4f6fb'
  const text = encodeURIComponent(`${category} - ${title}`)
  return `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='100%' height='100%' fill='${bg}'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='#345'>${category}</text></svg>`)}`
}

export default function ProductCard({product, onAdd, onView}){
  return (
    <article className="card">
      <img
        src={product.image}
        alt={product.title}
        loading="lazy"
        onError={(e)=>{ e.currentTarget.onerror=null; e.currentTarget.src = generatePlaceholder(product.category, product.title) }}
      />
      <div className="card-body">
        <h4>{product.title}</h4>
        <p className="desc">{product.description}</p>
      </div>
      <div className="card-footer">
        <div>
          <span className="badge">{product.category}</span>
        </div>
        <div className="card-actions">
          <div className="price">${product.price.toFixed(2)}</div>
          <button className="btn secondary" onClick={()=>onAdd(product)}>Add</button>
          <button className="btn" onClick={()=>onView(product)}>View</button>
        </div>
      </div>
    </article>
  )
}
