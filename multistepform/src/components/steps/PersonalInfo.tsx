import React, { useMemo, useState } from 'react'

interface Values {
  name: string
  email: string
  phone: string
}

interface Props {
  values: Values
  onChange: (patch: Partial<Values>) => void
  onNext: () => void
}

const emailRegex = /[^\s@]+@[^\s@]+\.[^\s@]+/

const PersonalInfo: React.FC<Props> = ({ values, onChange, onNext }) => {
  const [touched, setTouched] = useState<{ [K in keyof Values]?: boolean }>({})

  const errors = useMemo(() => {
    const e: Partial<Record<keyof Values, string>> = {}
    if (!values.name.trim()) e.name = 'This field is required'
    if (!values.email.trim()) e.email = 'This field is required'
    else if (!emailRegex.test(values.email)) e.email = 'Enter a valid email'
    if (!values.phone.trim()) e.phone = 'This field is required'
    return e
  }, [values])

  const handleNext = () => {
    // mark all touched to show errors if any
    setTouched({ name: true, email: true, phone: true })
    if (Object.keys(errors).length === 0) onNext()
  }

  return (
    <section className="panel">
      <h1 className="panel-title">Personal info</h1>
      <p className="panel-subtitle">Please provide your name, email address, and phone number.</p>

      <div className="field">
        <label className="field-label" htmlFor="name">Name</label>
        <input
          id="name"
          className={`input ${touched.name && errors.name ? 'input-error' : ''}`}
          placeholder="e.g. Stephen King"
          value={values.name}
          onChange={(e) => onChange({ name: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        />
        {touched.name && errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="email">Email Address</label>
        <input
          id="email"
          className={`input ${touched.email && errors.email ? 'input-error' : ''}`}
          placeholder="e.g. stephenking@lorem.com"
          value={values.email}
          onChange={(e) => onChange({ email: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
        {touched.email && errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          className={`input ${touched.phone && errors.phone ? 'input-error' : ''}`}
          placeholder="e.g. +1 234 567 890"
          value={values.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
        />
        {touched.phone && errors.phone && <span className="field-error">{errors.phone}</span>}
      </div>

      {/* Hidden Next trigger used by parent */}
      <button data-msf-next type="button" style={{ display: 'none' }} onClick={handleNext} />
    </section>
  )
}

export default PersonalInfo
