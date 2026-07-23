import React, { Component } from 'react'
import jwtDecode from 'jwt-decode'

class UserProfile extends Component {
  state = { user: null }
  componentDidMount() { try { this.setState({ user: jwtDecode(localStorage.usertoken) }) } catch (error) { this.props.history.push('/login') } }
  render() {
    const { user } = this.state
    if (!user) return null
    return <section className="page-shell profile-page" aria-labelledby="profile-title"><div className="page-heading"><p className="eyebrow">Account</p><h1 id="profile-title">Your profile</h1><p>Your account details and workspace role.</p></div><div className="surface-card profile-card"><div className="profile-avatar">{(user.first_name || user.email || 'U').charAt(0)}</div><dl><div><dt>First name</dt><dd>{user.first_name || '—'}</dd></div><div><dt>Last name</dt><dd>{user.last_name || '—'}</dd></div><div><dt>Email address</dt><dd>{user.email}</dd></div><div><dt>Role</dt><dd>{user.role === 1 ? 'Administrator' : 'Support requester'}</dd></div></dl></div></section>
  }
}
export default UserProfile
