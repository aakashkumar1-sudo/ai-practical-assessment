import React, { Component } from 'react'
import { Link, withRouter } from 'react-router-dom'
import jwtDecode from 'jwt-decode'

class Landing extends Component {
  logOut = () => {
    localStorage.removeItem('usertoken')
    this.props.history.push('/')
    this.forceUpdate()
  }

  getUser = () => {
    try {
      return localStorage.usertoken ? jwtDecode(localStorage.usertoken) : null
    } catch (error) {
      localStorage.removeItem('usertoken')
      return null
    }
  }

  render() {
    const user = this.getUser()
    const name = user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() : ''

    return (
      <div className="home-page">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="hero-copy">
            <p className="eyebrow">Support management, simplified</p>
            <h1 id="home-title">Get every support request moving.</h1>
            <p className="hero-description">Create, track and resolve tickets from one clear workspace.</p>
            <div className="hero-actions">
              {user ? (
                <>
                  <Link to="/addTicket" className="button button--primary">Create ticket</Link>
                  <Link to="/tickets" className="button button--secondary">View tickets</Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="button button--primary">Sign in</Link>
                  <Link to="/register" className="button button--secondary">Create account</Link>
                </>
              )}
            </div>
          </div>

          <aside className="account-card" aria-label="Account actions">
            {user ? (
              <>
                <div className="account-avatar" aria-hidden="true">{(name || 'U').charAt(0)}</div>
                <div className="account-details">
                  <span className="account-label">Signed in as</span>
                  <strong>{name || user.email}</strong>
                  <span>{user.email}</span>
                </div>
                <div className="account-actions">
                  <Link to="/userProfile" className="text-button">Profile</Link>
                  <button type="button" className="text-button text-button--danger" onClick={this.logOut}>Log out</button>
                </div>
              </>
            ) : (
              <>
                <div className="account-avatar account-avatar--guest" aria-hidden="true">?</div>
                <div className="account-details"><strong>Your support space</strong><span>Sign in to manage your tickets.</span></div>
              </>
            )}
          </aside>
        </section>

        <section className="homepage-ticker" aria-label="Support status updates">
          <span className="ticker-label"><span className="ticker-dot" />Service updates</span>
          <div className="ticker-viewport"><div className="ticker-track">All support systems are operational <span aria-hidden="true">•</span> New tickets are routed to the right team <span aria-hidden="true">•</span> Keep conversations and status updates in one place</div></div>
        </section>

        <section className="home-features" aria-label="SupportDesk features">
          <article><span className="feature-number">01</span><h2>Create</h2><p>Open a clear, detailed request in a few steps.</p></article>
          <article><span className="feature-number">02</span><h2>Track</h2><p>See every ticket and its current status at a glance.</p></article>
          <article><span className="feature-number">03</span><h2>Resolve</h2><p>Keep the conversation moving until the work is done.</p></article>
        </section>
      </div>
    )
  }
}

export default withRouter(Landing)
