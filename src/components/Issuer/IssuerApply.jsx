import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { applyCard } from '../../api/api'
import { useAppContext } from '../../contexts/AppContext'

function IssuerApply() {
  const navigate = useNavigate()
  const { setApiResponse } = useAppContext()

  const [formData, setFormData] = useState({
    name: '',
    employee_number: '',
    department: ''
  })
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = await applyCard(formData)
      setApiResponse(data)
      navigate('/issuer/apply-result')
    } catch (error) {
      console.error('API call failed:', error)
      alert(error.message || '申請失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>數位憑證申請</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="employee_number">員工編號</label>
          <input
            type="text"
            id="employee_number"
            name="employee_number"
            value={formData.employee_number}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">姓名</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">部門</label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="button-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '處理中...' : '送出'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/issuer/menu')}
          >
            返回菜單
          </button>
        </div>
      </form>
    </div>
  )
}

export default IssuerApply
