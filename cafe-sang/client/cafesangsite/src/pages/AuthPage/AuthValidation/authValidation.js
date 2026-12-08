const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const mobilePattern = /^09[0-9]{9}$/

export const mobileFormatError = 'شماره موبایل باید ۱۱ رقمی باشد و با ۰۹ شروع شود.'

function value(form, name) {
  return String(form.get(name) ?? '')
}

function normalizeDigits(text) {
  return text.replace(/[۰-۹٠-٩]/g, digit => {
    const zero = digit >= '۰' ? '۰' : '٠'
    return String(digit.charCodeAt(0) - zero.charCodeAt(0))
  })
}

export function limitDigits(text, length) {
  return normalizeDigits(text).replace(/[^0-9]/g, '').slice(0, length)
}

export function isValidMobile(mobile) {
  return mobilePattern.test(normalizeDigits(mobile))
}

export function validateLogin(form) {
  const errors = {}
  if (!value(form, 'identifier').trim()) errors.identifier = 'نام کاربری یا ایمیل را وارد کنید.'
  if (!value(form, 'password').trim()) errors.password = 'رمز عبور را وارد کنید.'
  return errors
}

export function validateRegister(form) {
  const errors = {}
  const email = value(form, 'email').trim()
  const mobile = value(form, 'mobile').trim()
  const password = value(form, 'password')
  const confirmation = value(form, 'confirmation')

  if (!value(form, 'fullName').trim()) errors.fullName = 'نام و نام خانوادگی را وارد کنید.'
  if (!isValidMobile(mobile)) errors.mobile = mobileFormatError
  if (email && !emailPattern.test(email)) errors.email = 'ایمیل را با قالب درست وارد کنید.'
  if (password.length < 8 || !password.trim()) errors.password = 'رمز عبور باید دست‌کم ۸ کاراکتر باشد.'
  if (!confirmation || confirmation !== password) errors.confirmation = 'تکرار رمز عبور باید با رمز عبور یکسان باشد.'
  if (form.get('terms') !== 'yes') errors.terms = 'برای ادامه، شرایط استفاده را بپذیرید.'
  return errors
}

