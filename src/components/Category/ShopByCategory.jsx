import './ShopByCategory.css'
import { FiArrowUpRight } from 'react-icons/fi'

const defaultCategories = [
  {
    id: 'sofa',
    title: 'Sofa & Furniture',
    image:
      'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&w=1800&auto=format&fit=crop',
    href: '#',
  },
  {
    id: 'lighting',
    title: 'Lighting',
    image:
      'https://images.unsplash.com/photo-1604014237800-1c9102c0a56e?q=80&w=1800&auto=format&fit=crop',
    href: '#',
  },
  {
    id: 'decor',
    title: 'Decor Items',
    image:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1800&auto=format&fit=crop',
    href: '#',
  },
  {
    id: 'rugs',
    title: 'Rugs',
    image:
      'https://images.unsplash.com/photo-1540570465866-9a9b6fd1d3e0?q=80&w=1800&auto=format&fit=crop',
    href: '#',
  },
]

function ShopByCategory({ categories = defaultCategories }) {
  const items = Array.isArray(categories) && categories.length ? categories : defaultCategories
  return (
    <section className="hd-cats">
      <div className="hd-cats__grid">
        {items.map((item) => (
          <a
            key={item.id}
            className="hd-cat"
            href={item.href || '#'}
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <div className="hd-cat__title">{item.title}</div>
            <span className="hd-cat__btn">
              Shop Now <FiArrowUpRight />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default ShopByCategory


