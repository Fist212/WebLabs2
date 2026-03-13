export default function ContactItem({ contact, onRemove, onSelect, isSelected }) {
  const handleCardClick = () => {
    if (isSelected) {
      onSelect(null)
    } else {
      onSelect(contact.id)
    }
  }

  return (
    <div
      style={{
        ...styles.card,
        ...(isSelected ? styles.selectedCard : {})
      }}
      onClick={handleCardClick}
    >
      <div style={styles.info}>
        <strong style={styles.name}>{contact.name}</strong>
        <span style={styles.phone}>{contact.phone}</span>
        <span style={styles.email}>{contact.email}</span>
      </div>
      <button
        style={styles.delete}
        onClick={(e) => {
          e.stopPropagation()
          onRemove(contact.id)
        }}
      >
        ✕
      </button>
    </div>
  )
}

const styles = {
  card: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 12px',
    borderRadius: 6,
    background: '#e2fbdb',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    transition: 'all 0.2s',
    cursor: 'pointer',
    border: '2px solid transparent',
    minHeight: '50px'
  },
  selectedCard: {
    background: '#c8e6c9',
    border: '2px solid #4caf50',
    boxShadow: '0 2px 8px rgba(76, 175, 80, 0.2)'
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  name: {
    fontSize: 14,
    color: '#1e3a2a',
    fontWeight: 'bold'
  },
  phone: {
    fontSize: 12,
    color: '#2e5a3a'
  },
  email: {
    fontSize: 12,
    color: '#2e5a3a'
  },
  delete: {
    cursor: 'pointer',
    background: 'transparent',
    color: '#d32f2f',
    border: '1px solid #d32f2f',
    borderRadius: 4,
    padding: '2px 6px',
    fontWeight: 'bold',
    fontSize: 14,
    transition: 'all 0.2s',
    ':hover': {
      background: '#d32f2f',
      color: '#fff'
    }
  }
}
