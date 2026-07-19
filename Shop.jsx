import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PRODUCTS } from '../data/products'

const PRICE_RANGES = [
  { id: 'all', label: 'All prices' },
  { id: 'under1000', label: 'Under ₹1,000' },
  { id: '1000to2000', label: '₹1,000 – ₹2,000' },
  { id: '2000to3000', label: '₹2,000 – ₹3,000' },
  { id: 'above3000', label: 'Above ₹3,000' },
]

function FilterPanel({ categories, toggleCategory, types, selectedTypes, toggleType, priceRange, setPriceRange, onClear }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-[11px] tracking-widest2 uppercase text-steel mb-3">Category</p>
        <div className="space-y-2.5">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-4 h-4 accent-[#3D5CFF]"
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="font-mono text-[11px] tracking-widest2 uppercase text-steel mb-3">Type</p>
        <div className="space-y-2.5">
          {types.map((type) => (
            <label key={type} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => toggleType(type)}
                className="w-4 h-4 accent-[#3D5CFF]"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="font-mono text-[11px] tracking-widest2 uppercase text-steel mb-3">Price</p>
        <div className="space-y-2.5">
          {PRICE_RANGES.map((range) => (
            <label key={range.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={priceRange === range.id}
                onChange={() => setPriceRange(range.id)}
                className="w-4 h-4 accent-[#3D5CFF]"
              />
              {range.label}
            </label>
          ))}
        </div>
      </div>

      <button onClick={onClear} className="font-mono text-xs uppercase tracking-wide text-steel hover:text-signal transition-colors">
        Clear all filters
      </button>
    </div>
  )
}

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [selectedTypes, setSelectedTypes] = useState([])
  const [priceRange, setPriceRange] = useState('all')
  const [sort, setSort] = useState('featured')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const cat = searchParams.get('category')
    const tag = searchParams.get('tag')
    if (cat) setCategories([cat])
    if (tag === 'Sale') setSort('featured')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const tagFilter = searchParams.get('tag')
  const allTypes = useMemo(() => [...new Set(PRODUCTS.map((p) => p.type))].sort(), [])

  const toggleCategory = (cat) => setCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))
  const toggleType = (type) => setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  const clearFilters = () => {
    setCategories([])
    setSelectedTypes([])
    setPriceRange('all')
  }

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (categories.length && !categories.includes(p.category)) return false
      if (selectedTypes.length && !selectedTypes.includes(p.type)) return false
      if (tagFilter && p.tag !== tagFilter) return false
      if (priceRange === 'under1000' && p.price >= 1000) return false
      if (priceRange === '1000to2000' && (p.price < 1000 || p.price > 2000)) return false
      if (priceRange === '2000to3000' && (p.price < 2000 || p.price > 3000)) return false
      if (priceRange === 'above3000' && p.price <= 3000) return false
      return true
    })
    if (sort === 'lowhigh') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'highlow') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'newest') list = [...list].sort((a, b) => (a.tag === 'New' ? -1 : 1) - (b.tag === 'New' ? -1 : 1))
    return list
  }, [categories, selectedTypes, priceRange, sort, tagFilter])

  const heading = tagFilter === 'Sale' ? 'Sale' : categories.length === 1 ? categories[0] : 'All products'

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 md:py-14">
      <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-widest2 uppercase text-signal mb-2">Catalog</p>
          <h1 className="font-display text-3xl font-medium">{heading}</h1>
          <p className="text-steel text-sm mt-1">{filtered.length} results</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-xs uppercase tracking-wide"
          >
            <SlidersHorizontal size={14} aria-hidden="true" /> Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-line px-3 py-2.5 text-sm w-auto"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="lowhigh">Price: low to high</option>
            <option value="highlow">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-10">
        <aside className="hidden lg:block">
          <FilterPanel
            categories={categories}
            toggleCategory={toggleCategory}
            types={allTypes}
            selectedTypes={selectedTypes}
            toggleType={toggleType}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            onClear={clearFilters}
          />
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="border border-line py-24 flex flex-col items-center text-center gap-3">
              <p className="font-display text-xl">No pieces match those filters</p>
              <button onClick={clearFilters} className="font-mono text-xs uppercase tracking-wide text-signal">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/80" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-ink border-l border-line p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <p className="font-mono text-xs uppercase tracking-widest2">Filters</p>
              <button onClick={() => setMobileOpen(false)} aria-label="Close filters">
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <FilterPanel
              categories={categories}
              toggleCategory={toggleCategory}
              types={allTypes}
              selectedTypes={selectedTypes}
              toggleType={toggleType}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              onClear={clearFilters}
            />
            <button
              onClick={() => setMobileOpen(false)}
              className="w-full mt-8 bg-signal text-paper py-3 font-mono text-xs uppercase tracking-wide"
            >
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
