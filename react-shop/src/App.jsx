import React, { useState, useMemo } from 'react'
import productsData from './data/products'
import ProductList from './components/ProductList'
import Filters from './components/Filters'

export default function App(){
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('relevance')
  const [selectedCategories, setSelectedCategories] = useState(new Set())
  const [cart, setCart] = useState([])

  const allCategories = useMemo(()=> Array.from(new Set(productsData.map(p=>p.category))).sort(), [])

  function toggleCategory(cat){
    setSelectedCategories(prev=>{
      const s = new Set(prev)
      if(s.has(cat)) s.delete(cat)
      else s.add(cat)
      return s
    })
  }

  function onAdd(product){
    setCart(prev=>[...prev, product])
    alert(`${product.title} added to cart`)
  }

  function onView(product){
    alert(`${product.title}\n\n${product.description}`)
  }

  const filtered = useMemo(()=>{
    let out = productsData.slice()
    if(q) out = out.filter(p=> (p.title + ' ' + p.description + ' ' + p.category).toLowerCase().includes(q.toLowerCase()))
    if(selectedCategories.size>0) out = out.filter(p=> selectedCategories.has(p.category))
    if(sort === 'price-asc') out.sort((a,b)=>a.price-b.price)
    else if(sort === 'price-desc') out.sort((a,b)=>b.price-a.price)
    else if(sort === 'rating') out.sort((a,b)=>b.rating-b.rating?b.rating-a.rating:0)
    else if(sort === 'name') out.sort((a,b)=>a.title.localeCompare(b.title))
    return out
  }, [q, selectedCategories, sort])

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Shop</h1>
        <div className="cart">Cart: {cart.length}</div>
      </header>

      <main className="container">
        <section className="controls">
          <Filters allCategories={allCategories} q={q} setQ={setQ} sort={sort} setSort={setSort} selectedCategories={selectedCategories} toggleCategory={toggleCategory} />
        </section>

        <section className="products">
          <div className="count">{filtered.length} product{filtered.length!==1?'s':''} found</div>
          <ProductList items={filtered} onAdd={onAdd} onView={onView} />
        </section>
      </main>

      <footer className="site-footer">Demo React e-commerce frontend — responsive and accessible.</footer>
    </div>
  )
}
