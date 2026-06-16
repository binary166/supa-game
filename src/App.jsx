import { useState } from 'react'
import './App.css'

const INVENTORY_ITEMS = [
  { id: 'add', isAddCard: true },
  { id: 1, name: 'Pot of Gold', price: 256, type: 'pot', rarity: 'epic', popular: true },
  { id: 2, name: 'Pink Monster', price: 384, type: 'monster', rarity: 'legendary', popular: true },
  { id: 3, name: 'Star Drop', price: 192, type: 'star', rarity: 'rare', popular: false },
  { id: 4, name: 'Pot of Gold', price: 256, type: 'pot', rarity: 'epic', popular: false },
  { id: 5, name: 'Crystal Fang', price: 448, type: 'monster', rarity: 'legendary', popular: true },
  { id: 6, name: 'Moon Dust', price: 128, type: 'star', rarity: 'rare', popular: false },
]

const FILTERS = [
  { id: 'all', label: 'All gifts' },
  { id: 'popular', label: 'Popular' },
]

const TAB_ITEMS = [
  { id: 'inventory', label: 'Inventory' },
  { id: 'referrals', label: 'Referrals' },
  { id: 'tasks', label: 'Tasks', badge: 'Soon' },
]

const ITEM_ICONS = {
  pot: 'PG',
  monster: 'PM',
  star: 'SD',
}

function getGiftLabel(count) {
  if (count % 10 === 1 && count % 100 !== 11) {
    return 'gift'
  }

  return 'gifts'
}

function getVisibleItems(activeFilter) {
  const addCard = INVENTORY_ITEMS[0]
  const filteredItems =
    activeFilter === 'popular'
      ? INVENTORY_ITEMS.slice(1).filter((item) => item.popular)
      : INVENTORY_ITEMS.slice(1)

  return [addCard, ...filteredItems]
}

function App() {
  const [selectedIds, setSelectedIds] = useState([])
  const [activeTab, setActiveTab] = useState('inventory')
  const [activeFilter, setActiveFilter] = useState('all')
  const [modalItem, setModalItem] = useState(null)
  const [isEmptyState, setIsEmptyState] = useState(false)

  const visibleItems =
    activeTab === 'inventory' && !isEmptyState ? getVisibleItems(activeFilter) : []
  const selectedItems = INVENTORY_ITEMS.filter((item) => selectedIds.includes(item.id))
  const totalActionPrice = selectedItems.reduce((total, item) => total + item.price, 0)

  const toggleSelect = (id) => {
    setSelectedIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((currentId) => currentId !== id)
        : [...currentIds, id],
    )
  }

  const openModal = (item) => setModalItem(item)

  const closeModal = () => setModalItem(null)

  const handleEmptyToggle = () => {
    setIsEmptyState((currentValue) => {
      const nextValue = !currentValue

      if (nextValue) {
        setSelectedIds([])
        setModalItem(null)
      }

      return nextValue
    })
  }

  const showInventoryContent = activeTab === 'inventory'

  return (
    <main className="app-shell">
      <section className="inventory-panel">
        <div className="panel-copy">
          <p className="eyebrow">Supa Game Inventory</p>
          <h1>Gift vault with selection, empty state, and quick actions.</h1>
          <p className="subtitle">
            Central content only: tabs, filters, inventory grid, floating action bar, and
            modal preview.
          </p>
        </div>

        <div className="tabs" role="tablist" aria-label="Inventory sections">
          {TAB_ITEMS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-button ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab(tab.id)
                setSelectedIds([])
                setModalItem(null)
              }}
            >
              <span>{tab.label}</span>
              {tab.badge ? <span className="tab-badge">{tab.badge}</span> : null}
            </button>
          ))}
        </div>

        {showInventoryContent ? (
          <>
            <div className="filters">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`filter-chip ${activeFilter === filter.id ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}

              <button
                type="button"
                className="filter-chip ghost-chip"
                onClick={handleEmptyToggle}
              >
                {isEmptyState ? 'Show grid' : 'Show empty'}
              </button>
            </div>

            {isEmptyState ? (
              <div className="empty-state">
                <div className="empty-icon-box" aria-hidden="true">
                  +
                </div>
                <h2>Your inventory is empty</h2>
                <p>
                  Win gifts in game modes or import your own items later to trade them for
                  balance.
                </p>
              </div>
            ) : (
              <div className="items-grid">
                {visibleItems.map((item) => {
                  if (item.isAddCard) {
                    return (
                      <button key={item.id} type="button" className="item-card add-card">
                        <span className="add-icon">+</span>
                        <span className="add-copy">Add your own gift</span>
                      </button>
                    )
                  }

                  const isSelected = selectedIds.includes(item.id)

                  return (
                    <article
                      key={item.id}
                      className={`item-card ${isSelected ? 'is-selected' : ''}`}
                    >
                      <button
                        type="button"
                        className={`select-circle ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => toggleSelect(item.id)}
                        aria-label={`Select ${item.name}`}
                      >
                        {isSelected ? 'x' : ''}
                      </button>

                      <button
                        type="button"
                        className="card-content"
                        onClick={() => openModal(item)}
                      >
                        <div
                          className={`item-visual visual-${item.type} rarity-${item.rarity}`}
                          aria-hidden="true"
                        >
                          {ITEM_ICONS[item.type]}
                        </div>
                        <div className="item-meta">
                          <span className="item-name">{item.name}</span>
                          <span className="item-price">{item.price} coins</span>
                        </div>
                      </button>
                    </article>
                  )
                })}
              </div>
            )}

            {selectedIds.length > 0 && !isEmptyState ? (
              <div className="bottom-action-bar">
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setSelectedIds([])}
                  aria-label="Clear selected gifts"
                >
                  x
                </button>
                <button type="button" className="action-btn primary-btn">
                  Claim {selectedIds.length} {getGiftLabel(selectedIds.length)}
                </button>
                <button type="button" className="action-btn success-btn">
                  Sell for {totalActionPrice} coins
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="empty-state alt-state">
            <div className="empty-icon-box" aria-hidden="true">
              !
            </div>
            <h2>{activeTab === 'referrals' ? 'Referral program soon' : 'Tasks are not ready yet'}</h2>
            <p>
              The inventory screen is fully interactive already. This tab is left as a stub
              for later expansion.
            </p>
          </div>
        )}

        {modalItem ? (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(event) => event.stopPropagation()}>
              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
                aria-label="Close preview"
              >
                x
              </button>
              <div
                className={`item-visual modal-visual visual-${modalItem.type} rarity-${modalItem.rarity}`}
                aria-hidden="true"
              >
                {ITEM_ICONS[modalItem.type]}
              </div>
              <div className="modal-copy">
                <p className="eyebrow">{modalItem.rarity}</p>
                <h2>{modalItem.name}</h2>
                <p>Preview the card, then decide whether to keep it or instantly sell it.</p>
              </div>
              <div className="modal-price">{modalItem.price} coins</div>
              <button type="button" className="action-btn primary-btn full-width-btn">
                Claim gift
              </button>
              <button type="button" className="action-btn success-btn full-width-btn">
                Sell now
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </main>
  )
}

export default App
