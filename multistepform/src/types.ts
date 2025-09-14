export type BillingCycle = 'monthly' | 'yearly'

export type PlanKey = 'arcade' | 'advanced' | 'pro'

export type AddOnKey = 'online' | 'storage' | 'profile'

export interface FormState {
  name: string
  email: string
  phone: string
  plan: PlanKey
  billing: BillingCycle
  addons: AddOnKey[]
}

export const PRICING = {
  plan: {
    arcade: { monthly: 9, yearly: 90 },
    advanced: { monthly: 12, yearly: 120 },
    pro: { monthly: 15, yearly: 150 },
  },
  addons: {
    online: { monthly: 1, yearly: 10 },
    storage: { monthly: 2, yearly: 20 },
    profile: { monthly: 2, yearly: 20 },
  },
} as const
