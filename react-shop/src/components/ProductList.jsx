import React from 'react'
import ProductCard from './ProductCard'

export default function ProductList({items, onAdd, onView}){
  if(!items || items.length===0) return (
    <div className="no-results">No Products Found</div>
  )
  return (
    <div className="product-list">
      {items.map(p=> (
        <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />
      ))}
    </div>
  )
}
