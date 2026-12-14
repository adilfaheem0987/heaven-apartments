import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react'

export function AuthPage({ mode }) {
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const isRegister = mode === 'register'
  const isForgot = mode === 'forgot'
  const title = isForgot ? 'A fresh start.' : isRegister ? 'Make yourself at home.' : 'Good to have you back.'

  const submit = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setMessage('Enter a valid email address to continue.')
      return
    }
    if (!isForgot && form.password.length < 8) {
      setMessage('Your password needs at least 8 characters.')
      return
    }
    if (isRegister && form.name.trim().length < 2) {
      setMessage('Add your name so your host knows who’s arriving.')
      return
    }
    if (isForgot) {
      setMessage('If this were a connected account, a reset link would be sent. Demo only—no email was sent.')
      return
    }
    setMessage('Authentication is a demo placeholder. No password was saved or sent.')
  }

  return (
    <main className="auth-page">
      <div className="auth-visual"><div className="auth-photo" /><div className="auth-visual-shade" /><Link className="auth-brand" to="/"><span className="brand-mark">H</span><span className="brand-copy"><strong>heaven</strong><small>APARTMENTS</small></span></Link><div className="auth-visual-copy"><p className="eyebrow">FIND SMARTER. STAY BETTER.</p><h2>Somewhere new<br />can feel like <em>home.</em></h2><p>Thoughtful stays in the places you want to be.</p></div><div className="auth-photo-credit">A little corner of home · Islamabad</div></div>
      <div className="auth-panel"><Link className="auth-back" to="/"><ArrowLeft size={16}/> Back to Heaven</Link><div className="auth-form-wrap"><p className="eyebrow">{isForgot ? 'ACCOUNT RECOVERY' : isRegister ? 'YOUR NEXT CHAPTER' : 'WELCOME BACK'}</p><h1>{title}</h1><p className="auth-intro">{isForgot ? 'Enter the email linked to your account and we’ll help you get back in.' : isRegister ? 'Create your account and start finding places that feel like yours.' : 'Sign in to pick up where your next stay begins.'}</p>
        <form className="auth-form" onSubmit={submit} noValidate>
          {isRegister && <label>Your name<input autoComplete="name" value={form.name} onChange={(event)=>setForm({...form,name:event.target.value})} placeholder="Ayesha Khan" required /></label>}
          <label>Email address<input autoComplete="email" type="email" value={form.email} onChange={(event)=>setForm({...form,email:event.target.value})} placeholder="you@example.com" required /></label>
          {!isForgot && <label>Password<div className="password-field"><input autoComplete={isRegister?'new-password':'current-password'} type={showPassword?'text':'password'} value={form.password} onChange={(event)=>setForm({...form,password:event.target.value})} placeholder="At least 8 characters" minLength={8} required /><button type="button" onClick={()=>setShowPassword((value)=>!value)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>}
          {!isRegister&&!isForgot&&<div className="auth-forgot"><span>Keep your account details private</span><Link to="/forgot-password">Forgot password?</Link></div>}
          {message&&<p className={message.startsWith('Authentication')||message.startsWith('If this')?'form-success':'form-error'} role="status">{message}</p>}
          <button className="button button-primary auth-submit" type="submit">{isForgot?'Send reset instructions':isRegister?'Create account':'Log in'} <ArrowRight size={17}/></button>
        </form>
        <div className="auth-divider"><span>or</span></div>
        <button className="button button-outline oauth-placeholder" type="button" onClick={()=>setMessage('Google sign-in is a placeholder until backend authentication is available.')}><span className="google-g">G</span> Continue with Google</button>
        <p className="oauth-note">Google OAuth integration placeholder · Not connected</p>
        {!isForgot&&<p className="auth-switch">{isRegister?'Already have an account?':'New to Heaven?'} <Link to={isRegister?'/login':'/register'}>{isRegister?'Log in':'Create an account'}</Link></p>}
        {isForgot&&<p className="auth-switch"><Link to="/login">Back to log in</Link></p>}
        <p className="auth-security"><ShieldCheck size={15}/> Your information is handled with care. Demo form data is not stored.</p>
      </div></div>
    </main>
  )
}
