import {
  MessageCircle,
  Folder,
  BarChart3,
  TrendingUp,
  BrainCircuit,
  Users,
  UploadCloud,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const menuIcons = {
  chat: MessageCircle,
  gestiones: Folder,
  'analisis-epin': BarChart3,
  tendencias: TrendingUp,
  prediccion: BrainCircuit,
  usuarios: Users,
  importaciones: UploadCloud
}

function Sidebar({
  menuItems,
  activeView,
  onChangeView,
  isOpen,
  onClose,
  isCollapsed,
  onToggleCollapse
}) {
  return (
    <aside
      className={`sidebar ${isOpen ? 'sidebar-open' : ''} ${
        isCollapsed ? 'sidebar-collapsed' : ''
      }`}
    >
      <div className="sidebar-mobile-top">
        <span className="sidebar-mobile-title">Menú</span>

        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <button
        type="button"
        className="sidebar-collapse-btn"
        onClick={onToggleCollapse}
        aria-label={isCollapsed ? 'Expandir menú' : 'Colapsar menú'}
        title={isCollapsed ? 'Expandir menú' : 'Colapsar menú'}
      >
        {isCollapsed ? (
          <ChevronRight size={20} />
        ) : (
          <ChevronLeft size={20} />
        )}
      </button>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = menuIcons[item.key]

          return (
            <button
              key={item.key}
              type="button"
              className={`sidebar-link ${
                activeView === item.key ? 'active' : ''
              }`}
              onClick={() => onChangeView(item.key)}
              title={isCollapsed ? item.label : ''}
            >
              <span className="sidebar-link-icon">
                {Icon && <Icon size={20} strokeWidth={1.8} />}
              </span>

              {!isCollapsed && (
                <span className="sidebar-link-text">
                  {item.label}
                </span>
              )}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar