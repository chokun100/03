import React from 'react'

interface StepSidebarProps {
  currentStep: number
}

const steps = [
  { num: 1, label: 'Your info' },
  { num: 2, label: 'Select plan' },
  { num: 3, label: 'Add-ons' },
  { num: 4, label: 'Summary' },
]

export const StepSidebar: React.FC<StepSidebarProps> = ({ currentStep }) => {
  return (
    <div className="sidebar">
      <ul className="steps">
        {steps.map((s) => (
          <li key={s.num} className={s.num === currentStep ? 'active' : ''}>
            <span className="step-number">{s.num}</span>
            <span className="step-text">
              <span className="step-title">Step {s.num}</span>
              <span className="step-label">{s.label}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default StepSidebar
