import React, { Component } from 'react'
import axios from 'axios'
import jwtDecode from 'jwt-decode'

class Ticket extends Component {
  state = { title: '', description: '', initialComment: '', priority: 'medium', assignedTo: '', users: [], isSubmitting: false, error: '' }
  componentDidMount() { axios.get('/tickets/users').then(response => this.setState({ users: response.data })).catch(() => this.setState({ error: 'Seeded users could not be loaded.' })) }
  onChange = event => this.setState({ [event.target.name]: event.target.value })
  onSubmit = event => {
    event.preventDefault()
    let createdBy
    try { createdBy = jwtDecode(localStorage.usertoken)._id } catch (error) { return this.props.history.push('/login') }
    this.setState({ isSubmitting: true, error: '' })
    axios.post('/tickets/addTickets', { ...this.state, createdBy })
      .then(() => this.props.history.push('/tickets'))
      .catch(error => this.setState({ error: error.response && error.response.data.error ? error.response.data.error : 'We could not create your ticket. Please try again.', isSubmitting: false }))
  }
  render() {
    const { title, description, initialComment, priority, assignedTo, users, isSubmitting, error } = this.state
    return <section className="page-shell form-page" aria-labelledby="new-ticket-title"><div className="page-heading"><p className="eyebrow">New request</p><h1 id="new-ticket-title">Create a support ticket</h1><p>Describe the issue and we’ll make sure it reaches the right team.</p></div><form className="surface-card ticket-form" noValidate onSubmit={this.onSubmit}>{error && <div className="form-alert" role="alert">{error}</div>}<div className="form-group"><label htmlFor="title">Ticket title</label><input id="title" name="title" value={title} onChange={this.onChange} required /></div><div className="form-group"><label htmlFor="description">Description</label><textarea id="description" name="description" rows="5" value={description} onChange={this.onChange} required /></div><div className="form-row"><div className="form-group"><label htmlFor="priority">Priority</label><select id="priority" name="priority" value={priority} onChange={this.onChange}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div><div className="form-group"><label htmlFor="assignedTo">Assignee <span>(optional)</span></label><select id="assignedTo" name="assignedTo" value={assignedTo} onChange={this.onChange}><option value="">Unassigned</option>{users.map(user => <option key={user._id} value={user._id}>{user.name} — {user.email}</option>)}</select></div></div><div className="form-group"><label htmlFor="initialComment">Initial comment <span>(optional)</span></label><textarea id="initialComment" name="initialComment" rows="3" value={initialComment} onChange={this.onChange} /></div><div className="form-actions"><button type="button" className="button button--ghost" onClick={() => this.props.history.push('/')}>Cancel</button><button type="submit" className="button button--primary" disabled={isSubmitting}>{isSubmitting ? 'Creating…' : 'Create ticket'}</button></div></form></section>
  }
}
export default Ticket
