import { Checkbox, Field, FormFeedback, FormHeading, FormSwitch, SubmitButton, usePreviewForm } from '../AuthFields/AuthFields.jsx'
import { validateLogin } from '../AuthValidation/authValidation.js'
import "../AuthPage.css"

export default function LoginForm({ title, heading, navigate }) {
  const { errors, busy, notice, onChange, onSubmit } = usePreviewForm(
    validateLogin, 'اتصال به سامانهٔ ورود هنوز برقرار نشده است.',
  )

  return (
    <div className="auth-login">
      <FormHeading title={title} heading={heading}>
        به حساب کاربری خود وارد شوید و به امکانات کافه معدن دسترسی داشته باشید.
      </FormHeading>
      <form className="auth-form" method="post" noValidate onChange={onChange} onSubmit={onSubmit}>
        <div className="auth-fields">
          <Field name="identifier" label="نام کاربری یا ایمیل" icon="user" autoComplete="username"
            autoCapitalize="none" spellCheck={false} dir="auto" required disabled={busy} error={errors.identifier} />
          <Field name="password" label="رمز عبور" icon="lock" type="password" autoComplete="current-password"
            dir="ltr" required disabled={busy} error={errors.password} />
        </div>

        <div className="auth-options">
          <Checkbox name="remember" disabled={busy}>مرا به خاطر بسپار</Checkbox>
          <a className="auth-text-link" href="/forgot-password" onClick={navigate}>فراموشی رمز عبور؟</a>
        </div>

        <SubmitButton icon="login" busy={busy}>ورود به حساب</SubmitButton>
        <FormFeedback notice={notice} hasErrors={Object.keys(errors).length > 0} />
      </form>
      <FormSwitch prompt="حساب کاربری ندارید؟" label="ثبت‌نام در کافه معدن"
        to="/register" navigate={navigate} icon="signup" />
    </div>
  )
}
