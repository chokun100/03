import React from 'react'
import type { BillingCycle, PlanKey } from '../../types'
import { PRICING } from '../../types'
import arcadeIcon from '../../assets/images/icon-arcade.svg'
import advancedIcon from '../../assets/images/icon-advanced.svg'
import proIcon from '../../assets/images/icon-pro.svg'

interface Props {
  plan: PlanKey
  billing: BillingCycle
  onChangePlan: (p: PlanKey) => void
  onChangeBilling: (b: BillingCycle) => void
  onNext: () => void
  onBack: () => void
}

const plans: { key: PlanKey; title: string; icon: string }[] = [
  { key: 'arcade', title: 'Arcade', icon: arcadeIcon },
  { key: 'advanced', title: 'Advanced', icon: advancedIcon },
  { key: 'pro', title: 'Pro', icon: proIcon },
]

const SelectPlan: React.FC<Props> = ({ plan, billing, onChangePlan, onChangeBilling, onNext }) => {
  return (
    <section className="panel">
      <h1 className="panel-title">Select your plan</h1>
      <p className="panel-subtitle">You have the option of monthly or yearly billing.</p>

      <div className="plan-grid">
        {plans.map((p) => {
          const price = PRICING.plan[p.key][billing]
          return (
            <button
              key={p.key}
              type="button"
              className={`plan-card ${plan === p.key ? 'selected' : ''}`}
              onClick={() => onChangePlan(p.key)}
            >
              <img className="plan-icon" src={p.icon} alt="" aria-hidden />
              <div className="plan-title">{p.title}</div>
              <div className="plan-price">
                ${price}/{billing === 'monthly' ? 'mo' : 'yr'}
              </div>
              {billing === 'yearly' && <div className="plan-bonus">2 months free</div>}
            </button>
          )
        })}
      </div>

      <div className="billing-toggle">
        <label>
          <input
            type="radio"
            name="billing"
            checked={billing === 'monthly'}
            onChange={() => onChangeBilling('monthly')}
          />
          <span>Monthly</span>
        </label>
        <label>
          <input
            type="radio"
            name="billing"
            checked={billing === 'yearly'}
            onChange={() => onChangeBilling('yearly')}
          />
          <span>Yearly</span>
        </label>
      </div>

      {/* Hidden Next trigger used by parent */}
      <button data-msf-next type="button" style={{ display: 'none' }} onClick={onNext} />
    </section>
  )
}

export default SelectPlan
