import React from 'react'
import type { AddOnKey, BillingCycle } from '../../types'
import { PRICING } from '../../types'

interface Props {
  selected: AddOnKey[]
  billing: BillingCycle
  onToggle: (key: AddOnKey) => void
  onNext: () => void
  onBack: () => void
}

const ADDONS: { key: AddOnKey; title: string; desc: string }[] = [
  { key: 'online', title: 'Online service', desc: 'Access to multiplayer games' },
  { key: 'storage', title: 'Larger storage', desc: 'Extra 1TB of cloud save' },
  { key: 'profile', title: 'Customizable profile', desc: 'Custom theme on your profile' },
]

const AddOns: React.FC<Props> = ({ selected, billing, onToggle, onNext }) => {
  return (
    <section className="panel">
      <h1 className="panel-title">Pick add-ons</h1>
      <p className="panel-subtitle">Add-ons help enhance your gaming experience.</p>

      <div className="addon-list">
        {ADDONS.map((a) => {
          const price = PRICING.addons[a.key][billing]
          const isChecked = selected.includes(a.key)
          return (
            <label key={a.key} className={`addon-item ${isChecked ? 'selected' : ''}`}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggle(a.key)}
              />
              <div className="addon-text">
                <div className="addon-title">{a.title}</div>
                <div className="addon-desc">{a.desc}</div>
              </div>
              <div className="addon-price">+${price}/{billing === 'monthly' ? 'mo' : 'yr'}</div>
            </label>
          )
        })}
      </div>

      {/* Hidden Next trigger used by parent */}
      <button data-msf-next type="button" style={{ display: 'none' }} onClick={onNext} />
    </section>
  )
}

export default AddOns
