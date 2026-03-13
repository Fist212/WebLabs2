import { useState } from 'react'
import Header from './components/Header'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import ContactDetails from './components/ContactDetails.jsx'
import StateIndicator from './components/StateIndicator'

export default function App() {
  const [contacts, setContacts] = useState([])
  const [selectedContactId, setSelectedContactId] = useState(null)
  const [editingContact, setEditingContact] = useState(null)
  const [isTyping, setIsTyping] = useState(false)

  const addContact = (contact) => {
    const newContact = { ...contact, id: Date.now() }
    setContacts([...contacts, newContact])
    setSelectedContactId(newContact.id)
    setIsTyping(false)
  }

  const updateContact = (updatedContact) => {
    setContacts(contacts.map(c =>
      c.id === updatedContact.id ? updatedContact : c
    ))
    setEditingContact(null)
    setSelectedContactId(updatedContact.id)
    setIsTyping(false)
  }

  const removeContact = (id) => {
    setContacts(contacts.filter(c => c.id !== id))
    if (selectedContactId === id) {
      setSelectedContactId(null)
    }
    if (editingContact?.id === id) {
      setEditingContact(null)
    }
  }

  const selectContact = (id) => {
    setSelectedContactId(id)
    setEditingContact(null)
    setIsTyping(false)
  }

  const startEditing = (contact) => {
    setEditingContact(contact)
    setSelectedContactId(null)
    setIsTyping(true)
  }

  const cancelEditing = () => {
    setEditingContact(null)
    setIsTyping(false)
  }

  const handleTyping = (isTypingValue) => {
    setIsTyping(isTypingValue)
  }

  const selectedContact = contacts.find(c => c.id === selectedContactId)


  const getCurrentState = () => {

    if (editingContact) return 'редактирование контакта'
    if (contacts.length === 0 && !isTyping) return 'пустой список'
    if (isTyping) return 'ввод контакта'
    if (selectedContactId) return 'контакт выбран'
    if (contacts.length > 0) return 'список заполнен'
    return 'пустой список'
  }

  return (
    <div style={styles.container}>
      {/* Индикатор состояния сверху */}
      <StateIndicator currentState={getCurrentState()} />

      <div style={styles.mainContent}>
        <div style={styles.left}>
          <Header title={editingContact ? "Редактировать контакт" : "Добавить контакт"} />
          <ContactForm
            onAdd={addContact}
            onUpdate={updateContact}
            editingContact={editingContact}
            onCancelEdit={cancelEditing}
            onTyping={handleTyping}
          />
        </div>
        <div style={styles.middle}>
          <Header title="Список контактов" count={contacts.length} />
          <ContactList
            contacts={contacts}
            onRemove={removeContact}
            onSelect={selectContact}
            selectedId={selectedContactId}
          />
        </div>
        <div style={styles.right}>
          <Header title="Детали контакта" />
          <ContactDetails
            contact={selectedContact}
            onEdit={startEditing}
            onDelete={removeContact}
          />
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    width: '100vw',
    fontFamily: 'Arial, sans-serif'
  },
  mainContent: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden'
  },
  left: {
    flex: 0.25,
    padding: 20,
    background: '#f0f7f0',
    overflowY: 'auto',
    borderRight: '1px solid #a3d9a5'
  },
  middle: {
    flex: 0.4,
    padding: 20,
    background: '#fff',
    overflowY: 'auto',
    borderRight: '1px solid #a3d9a5'
  },
  right: {
    flex: 0.35,
    padding: 20,
    background: '#f9fff9',
    overflowY: 'auto'
  }
}
