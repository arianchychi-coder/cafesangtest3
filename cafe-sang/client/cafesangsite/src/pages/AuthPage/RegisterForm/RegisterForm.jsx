import { useState } from 'react'
import { Checkbox, Field, FormFeedback, FormHeading, FormSwitch, Icon, SubmitButton, usePreviewForm } from '../AuthFields/AuthFields.jsx'
import { validateRegister } from '../AuthValidation/authValidation.js'
import MobileVerification, { useMobileVerification } from '../MobileVerification/MobileVerification.jsx'
import "../AuthPage.css"

export default function RegisterForm({ title, heading, navigate }) {
  const verification = useMobileVerification()
  const [detailsReady, setDetailsReady] = useState(false)
  const { errors, busy, notice, clearError, onChange, onSubmit } = usePreviewForm(
    validateRegistration, 'اتصال به سامانهٔ ثبت‌نام هنوز برقرار نشده است.',
  )

  function validateRegistration(form) {
    const problems = validateRegister(form)
    if (!problems.mobile && !verification.verified) {
      problems.verificationCode = verification.requested
        ? 'برای ادامه، کد چهاررقمی را کامل وارد کنید.'
        : 'برای ادامه، ابتدا کد تأیید را بگیرید.'
    }
    return problems
  }

  function updateReadiness(form) {
    const problems = validateRegister(new FormData(form))
    setDetailsReady(Object.keys(problems).every(name => name === 'mobile'))
  }

  function handleChange(event) {
    onChange(event)
    if (event.target.name === 'mobile') clearError('verificationCode')
    updateReadiness(event.currentTarget)
  }

  function handleSubmit(event) {
    updateReadiness(event.currentTarget)
    onSubmit(event)
  }

  return (
    <div className="auth-register">
      <FormHeading title={title} heading={heading}>
        با ثبت‌نام در کافه معدن، از خدمات و امکانات مجموعه بهره‌مند شوید.
      </FormHeading>
      <form className="auth-form" method="post" noValidate onChange={handleChange} onSubmit={handleSubmit}>
        <div className="auth-fields">
          <Field name="fullName" label="نام و نام خانوادگی" icon="user" autoComplete="name" dir="auto"
            required disabled={busy} error={errors.fullName} />
          <MobileVerification verification={verification} disabled={busy}
            mobileError={errors.mobile} codeError={errors.verificationCode}
            onCodeRequested={() => clearError('verificationCode')} />
          <Field name="email" label="ایمیل (اختیاری)" icon="mail" type="email" autoComplete="email" dir="ltr"
            disabled={busy} error={errors.email} />
          <Field name="password" label="رمز عبور" icon="lock" type="password" autoComplete="new-password" dir="ltr"
            hint="حداقل ۸ کاراکتر" required disabled={busy} error={errors.password} />
          <Field name="confirmation" label="تکرار رمز عبور" icon="lock" type="password" autoComplete="new-password"
            dir="ltr" required disabled={busy} error={errors.confirmation} />
        </div>

        <div className="auth-options">
          <Checkbox name="terms" required disabled={busy} error={errors.terms}>
            با <strong>قوانین و شرایط استفاده</strong> از سایت موافق هستم.
          </Checkbox>
        </div>

        <SubmitButton icon="signup" busy={busy}>ثبت‌نام</SubmitButton>
        <FormFeedback notice={notice} hasErrors={Object.keys(errors).length > 0} />
      </form>
      {detailsReady && verification.verified && (
        <a className="auth-seller-entry" href="/seller" onClick={navigate}>
          <span className="auth-seller-emblem"><Icon name="store" /></span>
          <span className="auth-seller-copy">
            <strong>می‌خواهید فروشنده شوید؟</strong>
            <span>ورود به مسیر همکاری با کافه معدن</span>
          </span>
          <span className="auth-seller-arrow"><Icon name="arrow" /></span>
        </a>
      )}
      <FormSwitch prompt="قبلاً ثبت‌نام کرده‌اید؟" label="ورود به حساب کاربری"
        to="/login" navigate={navigate} icon="login" />
    </div>
  )
}
