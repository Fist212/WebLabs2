import ContactItem from './ContactItem'

export default function ContactList({ contacts, onRemove, onSelect, selectedId }) {
  if (!contacts.length) {
    return (
      <div style={styles.emptyState}>
        <p style={styles.emptyText}>Список контактов пуст</p>
        <p style={styles.emptySubtext}>Добавьте новый контакт через форму слева</p>
      </div>
    )
  }

  return (
    <div style={styles.list}>
      {contacts.map(c => (
        <ContactItem
          key={c.id}
          contact={c}
          onRemove={onRemove}
          onSelect={onSelect}
          isSelected={c.id === selectedId}
        />
      ))}
      {contacts.length > 0 && (
        <p style={styles.hint}></p>
      )}
    </div>
  )
}

const styles = {
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    minHeight: '200px'
  },
  emptyState: {
    textAlign: 'center',
    padding: 40,
    background: '#f5f5f5',
    borderRadius: 8
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999'
  },
  hint: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic'
  }
}
