import React, { Component } from 'react'
import { login } from './UserFunctions'

class Login extends Component {
  constructor() {
    super()
    this.state = {
      email: '',
      password: '',
      error: {}
    }

    this.onChange = this.onChange.bind(this)
    this.onSubmit = this.onSubmit.bind(this)
  }

  onChange(e) {
    this.setState({ [e.target.name]: e.target.value })
  }
  onSubmit(e) {
    e.preventDefault()

    const user = {
      email: this.state.email,
      password: this.state.password
    }

    login(user).then(res => {
      if (res) {
        this.props.history.push(`/`)
      }

    })
  }

  render() {
    return (
      <section className="page-shell auth-page">
            <form className="surface-card auth-card" noValidate onSubmit={this.onSubmit}>
              <p className="eyebrow">Welcome back</p>
              <h1>Sign in to SupportDesk</h1>
              <p className="auth-intro">Manage your support requests in one place.</p>
              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                className="form-control"
                  name="email"
                  placeholder="Enter email"
                  value={this.state.email}
                  onChange={this.onChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                className="form-control"
                  name="password"
                  placeholder="Password"
                  value={this.state.password}
                  onChange={this.onChange}
                />
              </div>
              <button
                type="submit"
                className="button button--primary button--full"
              >
                Sign in
              </button>
            </form>
      </section>
    )
  }
}

export default Login
