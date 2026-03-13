export default function StateIndicator({ currentState }) {
  const stateInfo = {
    'пустой список': {
      label: 'Пустой список',
      color: '#9e9e9e',
      description: 'В списке нет контактов'
    },
    'ввод контакта': {
      label: 'Ввод контакта',
      color: '#2196f3',
      description: 'Заполнение формы нового контакта'
    },
    'контакт добавлен': {
      label: 'Контакт добавлен',
      color: '#4caf50',
      description: 'Новый контакт успешно сохранен'
    },
    'контакт выбран': {
      label: 'Контакт выбран',
      color: '#ff9800',
      description: 'Просмотр деталей контакта'
    },
    'ошибка валидации': {
      label: 'Ошибка валидации',
      color: '#d32f2f',
      description: 'Неверный формат данных'
    },
    'список заполнен': {
      label: 'Список заполнен',
      color: '#4caf50',
      description: 'Отображение всех контактов'
    },
    'редактирование контакта': {
      label: 'Редактирование',
      color: '#9c27b0',
      description: 'Изменение существующего контакта'
    }
  }

  const info = stateInfo[currentState] || {
    label: currentState,
    color: '#757575',
    description: 'Текущее состояние системы'
  }

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <span style={styles.label}>Текущее состояние:</span>
        <div style={styles.badgeContainer}>
          <span
            style={{
              ...styles.badge,
              backgroundColor: info.color,
              boxShadow: `0 2px 8px ${info.color}40`
            }}
          >
            {info.label}
          </span>
          <span style={styles.description}>{info.description}</span>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    backgroundColor: '#f8f9fa',
    borderBottom: '2px solid #a3d9a5',
    padding: '8px 20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
  },
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: 15,
    flexWrap: 'wrap'
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500'
  },
  badgeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap'
  },
  badge: {
    padding: '4px 12px',
    borderRadius: 16,
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    transition: 'all 0.3s ease'
  },
  description: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic'
  }
}
