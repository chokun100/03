import React from 'react'
import type { FormState } from '../../types'
import { PRICING } from '../../types'

interface Props {
  form: FormState
  onBack: () => void
  onConfirm: () => void
  onEditPlan: () => void
}

const Summary: React.FC<Props> = ({ form, onConfirm, onEditPlan }) => {
  const { plan, billing, addons } = form
  const planPrice = PRICING.plan[plan][billing]
  const addonPrices = addons.map((k) => PRICING.addons[k][billing])
  const total = planPrice + addonPrices.reduce((a, b) => a + b, 0)

  const billingLabel = billing === 'monthly' ? 'mo' : 'yr'

  const addonList = addons.map((k) => (
    <div key={k} className="summary-row">
      <span className="summary-label">
        {k === 'online' && 'Online service'}
        {k === 'storage' && 'Larger storage'}
        {k === 'profile' && 'Customizable profile'}
      </span>
      <span className="summary-price">+${PRICING.addons[k][billing]}/{billingLabel}</span>
    </div>
  ))

  return (
    <section className="panel">
      <h1 className="panel-title">Finishing up</h1>
      <p className="panel-subtitle">Double-check everything looks OK before confirming.</p>

      <div className="summary-card">
        <div className="summary-header">
          <div>
            <div className="summary-plan">{plan[0].toUpperCase() + plan.slice(1)} ({billing === 'monthly' ? 'Monthly' : 'Yearly'})</div>
            <button className="link" type="button" onClick={onEditPlan}>
              Change
            </button>
          </div>
          <div className="summary-plan-price">${planPrice}/{billingLabel}</div>
        </div>
        <div className="summary-sep" />
        <div className="summary-addons">
          {addonList.length ? addonList : <div className="muted">No add-ons selected</div>}
        </div>
      </div>

      <div className="summary-total">
        <span>Total (per {billing === 'monthly' ? 'month' : 'year'})</span>
        <span className="total-amount">+${total}/{billingLabel}</span>
      </div>

      {/* Hidden Next trigger used by parent - here it acts as confirm */}
      <button data-msf-next type="button" style={{ display: 'none' }} onClick={onConfirm} />
    </section>
  )
}

export default Summary
