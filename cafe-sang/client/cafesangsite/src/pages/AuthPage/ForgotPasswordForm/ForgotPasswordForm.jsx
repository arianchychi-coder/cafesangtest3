import { useEffect } from 'react'
import { Field, FormFeedback, FormHeading, FormSwitch, SubmitButton, usePreviewForm } from '../AuthFields/AuthFields.jsx'
import MobileVerification, { useMobileVerification } from '../MobileVerification/MobileVerification.jsx'

function validateNewPassword(form) {
  const password = String(form.get('password') ?? '')
  const confirmation = String(form.get('confirmation') ?? '')
  const errors = {}

  if (password.length < 8 || !password.trim()) {
    errors.password = 'رمز جدید باید دست‌کم ۸ کاراکتر باشد.'
  }
  if (!confirmation || confirmation !== password) {
    errors.confirmation = 'تکرار رمز جدید باید با رمز جدید یکسان باشد.'
  }
  return errors
}

function NewPasswordForm({ heading, navigate }) {
  const { errors, busy, notice, onChange, onSubmit } = usePreviewForm(
    validateNewPassword, 'پس از اتصال به سامانه، رمز جدید شما ثبت می‌شود.',
  )

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [heading])

  return (
    <div className="auth-recovery">
      <FormHeading title="تعیین رمز جدید" heading={heading}>
        رمز جدید را وارد کنید و برای تأیید، آن را دوباره بنویسید.
      </FormHeading>
      <form className="auth-form" method="post" noValidate onChange={onChange} onSubmit={onSubmit}>
        <div className="auth-fields">
          <Field name="password" label="رمز جدید" icon="lock" type="password" dir="ltr"
            autoComplete="new-password" hint="حداقل ۸ کاراکتر"
            required disabled={busy} error={errors.password} />
          <Field name="confirmation" label="تکرار رمز جدید" icon="lock" type="password" dir="ltr"
            autoComplete="new-password" required disabled={busy} error={errors.confirmation} />
        </div>
        <SubmitButton icon="check" busy={busy}>ثبت رمز جدید</SubmitButton>
        <FormFeedback notice={notice} hasErrors={Object.keys(errors).length > 0} />
      </form>
      <FormSwitch label="بازگشت به ورود" to="/login" navigate={navigate} icon="login" />
    </div>
  )
}

export default function ForgotPasswordForm({ title, heading, navigate }) {
  const verification = useMobileVerification()

  if (verification.verified) {
    return <NewPasswordForm heading={heading} navigate={navigate} />
  }

  return (
    <div className="auth-recovery">
      <FormHeading title={title} heading={heading}>
        شماره موبایلی را که با آن ثبت‌نام کرده‌اید وارد کنید.
      </FormHeading>
      <form className="auth-form" method="post" noValidate onSubmit={event => event.preventDefault()}>
        <MobileVerification verification={verification} />
      </form>
      <FormSwitch label="بازگشت به ورود" to="/login" navigate={navigate} icon="login" />
    </div>
  )
}
