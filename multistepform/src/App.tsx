import { useMemo, useState } from 'react'
import './index.css'
import { StepSidebar } from './components/StepSidebar.tsx'
import PersonalInfo from './components/steps/PersonalInfo.tsx'
import SelectPlan from './components/steps/SelectPlan.tsx' 
import AddOns from './components/steps/AddOns.tsx'
import Summary from './components/steps/Summary.tsx'
import ThankYou from './components/steps/ThankYou.tsx'
import type { AddOnKey, BillingCycle, FormState, PlanKey } from './types.ts'

function App() {
  const [step, setStep] = useState<number>(1)
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    plan: 'arcade',
    billing: 'monthly',
    addons: [],
  })

  const goNext = () => setStep((s) => Math.min(s + 1, 5))
  const goBack = () => setStep((s) => Math.max(s - 1, 1))

  const setPersonal = (patch: Partial<Pick<FormState, 'name' | 'email' | 'phone'>>) =>
    setForm((f: FormState) => ({ ...f, ...patch }))

  const setPlan = (plan: PlanKey) => setForm((f: FormState) => ({ ...f, plan }))
  const setBilling = (billing: BillingCycle) => setForm((f: FormState) => ({ ...f, billing }))
  const toggleAddon = (key: AddOnKey) =>
    setForm((f: FormState) => ({
      ...f,
      addons: f.addons.includes(key)
        ? f.addons.filter((a: AddOnKey) => a !== key)
        : [...f.addons, key],
    }))

  const content = useMemo(() => {
    switch (step) {
      case 1:
        return (
          <PersonalInfo
            values={{ name: form.name, email: form.email, phone: form.phone }}
            onChange={setPersonal}
            onNext={goNext}
          />
        )
      case 2:
        return (
          <SelectPlan
            plan={form.plan}
            billing={form.billing}
            onChangePlan={setPlan}
            onChangeBilling={setBilling}
            onNext={goNext}
            onBack={goBack}
          />
        )
      case 3:
        return (
          <AddOns
            selected={form.addons}
            billing={form.billing}
            onToggle={toggleAddon}
            onNext={goNext}
            onBack={goBack}
          />
        )
      case 4:
        return (
          <Summary
            form={form}
            onBack={goBack}
            onConfirm={() => setStep(5)}
            onEditPlan={() => setStep(2)}
          />
        )
      case 5:
        return <ThankYou />
      default:
        return null
    }
  }, [step, form])

  return (
    <div className="msf-root">
      <div className="msf-card">
        <aside className="msf-sidebar">
          <StepSidebar currentStep={step} />
        </aside>
        <main className="msf-content">
          {content}
          {step >= 1 && step <= 4 && (
            <div className="msf-actions">
              {step > 1 ? (
                <button className="btn btn-ghost" onClick={goBack}>
                  Go Back
                </button>
              ) : (
                <span />
              )}
              {step < 4 ? (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    // delegate to child where validation occurs via onNext
                    const nextBtn = document.querySelector(
                      '[data-msf-next]'
                    ) as HTMLButtonElement | null
                    nextBtn?.click()
                  }}
                >
                  Next Step
                </button>
              ) : (
                <button className="btn btn-primary" onClick={() => setStep(5)}>
                  Confirm
                </button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
