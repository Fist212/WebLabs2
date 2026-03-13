export default function ContactDetails({ contact, onEdit, onDelete }) {
  if (!contact) {
    return (
      <div style={styles.emptyState}>
        <p style={styles.emptyText}>Контакт не выбран</p>
        <p style={styles.emptySubtext}>Кликните на контакт в списке, чтобы увидеть детали</p>
      </div>
    )
  }

  return (
    <div style={styles.details}>
      <div style={styles.avatar}>
        {contact.name.charAt(0).toUpperCase()}
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Имя</label>
        <div style={styles.value}>{contact.name}</div>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Телефон</label>
        <div style={styles.value}>
          <a href={`tel:${contact.phone}`} style={styles.link}>
            {contact.phone}
          </a>
        </div>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Email</label>
        <div style={styles.value}>
          <a href={`mailto:${contact.email}`} style={styles.link}>
            {contact.email}
          </a>
        </div>
      </div>

      <div style={styles.actions}>
        <button
          style={styles.editButton}
          onClick={() => onEdit(contact)}
        >
          Редактировать
        </button>
        <button
          style={styles.deleteButton}
          onClick={() => {
            if (window.confirm('Удалить контакт?')) {
              onDelete(contact.id)
            }
          }}
        >
          Удалить
        </button>
      </div>
    </div>
  )
}

const styles = {
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20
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
  avatar: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: '#4caf50',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 32,
    fontWeight: 'bold',
    margin: '0 auto 10px'
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
    padding: 10,
    background: '#f5f5f5',
    borderRadius: 5
  },
  label: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase'
  },
  value: {
    fontSize: 16,
    color: '#333'
  },
  link: {
    color: '#4caf50',
    textDecoration: 'none',
    ':hover': {
      textDecoration: 'underline'
    }
  },
  actions: {
    display: 'flex',
    gap: 10,
    marginTop: 20
  },
  editButton: {
    flex: 1,
    padding: 10,
    border: 'none',
    borderRadius: 5,
    background: '#4caf50',
    color: '#fff',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 'bold'
  },
  deleteButton: {
    flex: 1,
    padding: 10,
    border: 'none',
    borderRadius: 5,
    background: '#d32f2f',
    color: '#fff',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 'bold'
  }
}
