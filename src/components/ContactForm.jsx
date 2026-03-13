import { useState, useEffect } from 'react'

export default function ContactForm({ onAdd, onUpdate, editingContact, onCancelEdit, onTyping }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState({})

  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name)
      setPhone(editingContact.phone)
      setEmail(editingContact.email)
      setError('')
    }
  }, [editingContact])

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email)
  const validateName = (name) => /^[A-Za-zА-Яа-яЁё\s]+$/.test(name) && name.trim().length > 0
  const validatePhone = (phone) => /^\+\d{7,15}$/.test(phone)

  const validateField = (field, value) => {
    if (field === 'name') {
      if (!value.trim()) return 'Имя обязательно'
      if (!validateName(value)) return 'Имя должно содержать только буквы'
    }
    if (field === 'phone') {
      if (!value) return 'Телефон обязателен'
      if (!validatePhone(value)) return 'Телефон должен начинаться с + и содержать 7-15 цифр'
    }
    if (field === 'email') {
      if (!value) return 'Email обязателен'
      if (!validateEmail(value)) return 'Введите корректный email'
    }
    return ''
  }

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true })
  }


  const handleInputChange = (setter, value) => {
    setter(value)

    const hasTyping = value !== '' || phone !== '' || email !== '' || name !== ''
    onTyping(hasTyping)
  }

  const submit = (e) => {
    e.preventDefault()

    const nameError = validateField('name', name)
    const phoneError = validateField('phone', phone)
    const emailError = validateField('email', email)

    if (nameError || phoneError || emailError) {
      setError(nameError || phoneError || emailError)
      return
    }

    setError('')
    const contactData = { name: name.trim(), phone, email }

    if (editingContact) {
      onUpdate({ ...contactData, id: editingContact.id })
    } else {
      onAdd(contactData)
    }


    setName('')
    setPhone('')
    setEmail('')
    setTouched({})
    onTyping(false)
  }

  const cancel = () => {
    setName('')
    setPhone('')
    setEmail('')
    setError('')
    setTouched({})
    onCancelEdit()
    onTyping(false)
  }

  const getFieldError = (field) => {
    if (touched[field]) {
      return validateField(field,
        field === 'name' ? name : field === 'phone' ? phone : email
      )
    }
    return ''
  }

  return (
    <form onSubmit={submit} style={styles.form}>
      <div style={styles.fieldGroup}>
        <input
          style={{...styles.input, borderColor: getFieldError('name') ? '#d32f2f' : '#a3d9a5'}}
          placeholder="Имя *"
          value={name}
          onChange={e => handleInputChange(setName, e.target.value)}
          onBlur={() => handleBlur('name')}
        />
        {getFieldError('name') && <span style={styles.fieldError}>{getFieldError('name')}</span>}
      </div>

      <div style={styles.fieldGroup}>
        <input
          style={{...styles.input, borderColor: getFieldError('phone') ? '#d32f2f' : '#a3d9a5'}}
          placeholder="Телефон * (+71234567890)"
          value={phone}
          onChange={e => handleInputChange(setPhone, e.target.value)}
          onBlur={() => handleBlur('phone')}
        />
        {getFieldError('phone') && <span style={styles.fieldError}>{getFieldError('phone')}</span>}
      </div>

      <div style={styles.fieldGroup}>
        <input
          style={{...styles.input, borderColor: getFieldError('email') ? '#d32f2f' : '#a3d9a5'}}
          placeholder="Email *"
          value={email}
          onChange={e => handleInputChange(setEmail, e.target.value)}
          onBlur={() => handleBlur('email')}
        />
        {getFieldError('email') && <span style={styles.fieldError}>{getFieldError('email')}</span>}
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.buttonGroup}>
        <button type="submit" style={styles.button}>
          {editingContact ? 'Сохранить' : 'Добавить'}
        </button>
        {editingContact && (
          <button type="button" onClick={cancel} style={styles.cancelButton}>
            Отмена
          </button>
        )}
      </div>
    </form>
  )
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  },
  input: {
    padding: 10,
    borderRadius: 5,
    border: '1px solid #a3d9a5',
    outline: 'none',
    backgroundColor: '#eff9f2',
    color: '#000000',
    fontSize: 14
  },
  buttonGroup: {
    display: 'flex',
    gap: 10,
    marginTop: 5
  },
  button: {
    flex: 1,
    padding: 10,
    border: 'none',
    borderRadius: 5,
    background: '#4caf50',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'background 0.3s',
    fontSize: 14,
    fontWeight: 'bold'
  },
  cancelButton: {
    flex: 1,
    padding: 10,
    border: 'none',
    borderRadius: 5,
    background: '#9e9e9e',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'background 0.3s',
    fontSize: 14,
    fontWeight: 'bold'
  },
  error: {
    color: '#d32f2f',
    fontSize: 13,
    margin: 0,
    padding: 5,
    backgroundColor: '#ffebee',
    borderRadius: 3,
    textAlign: 'center'
  },
  fieldError: {
    color: '#d32f2f',
    fontSize: 12,
    marginLeft: 5
  }
}
