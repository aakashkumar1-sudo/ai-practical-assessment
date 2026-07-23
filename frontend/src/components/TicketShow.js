import React, { Component } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { Badge } from 'react-bootstrap'

class ShowTickets extends Component {
  state = { data: [], allTickets: [], search: '', filter: 'all', loading: true, error: '' }
  componentDidMount() { this.getTickets() }
  getTickets = () => axios.get('tickets/getTicketAll').then(response => this.setState({ data: response.data, allTickets: response.data, loading: false, error: '' })).catch(() => this.setState({ loading: false, error: 'Tickets could not be loaded. Check your connection and try again.' }))
  applyFilters = (search = this.state.search, filter = this.state.filter) => {
    const query = search.toLowerCase()
    const data = this.state.allTickets.filter(ticket => (filter === 'all' || ticket.status === Number(filter)) && `${ticket.name} ${ticket.content} ${ticket.assignee || ''}`.toLowerCase().includes(query))
    this.setState({ data, search, filter })
  }
  statusName = status => <Badge pill className={`status-badge status-badge--${status}`}>{['Open', 'Waiting', 'Closed'][status] || 'Open'}</Badge>
  render() {
    const { data, loading, error, search, filter } = this.state
    return <section className="page-shell tickets-page" aria-labelledby="tickets-title"><div className="page-heading page-heading--split"><div><p className="eyebrow">Your workspace</p><h1 id="tickets-title">Tickets</h1><p>Search, filter and keep every request moving.</p></div><Link className="button button--primary" to="/addTicket">Create ticket</Link></div><div className="surface-card ticket-list-card"><div className="ticket-toolbar"><div className="filter-group" aria-label="Filter tickets by status"><button className={filter === 'all' ? 'is-active' : ''} type="button" onClick={() => this.applyFilters(search, 'all')}>All</button><button className={filter === '0' ? 'is-active' : ''} type="button" onClick={() => this.applyFilters(search, '0')}>Open</button><button className={filter === '1' ? 'is-active' : ''} type="button" onClick={() => this.applyFilters(search, '1')}>Waiting</button><button className={filter === '2' ? 'is-active' : ''} type="button" onClick={() => this.applyFilters(search, '2')}>Closed</button></div><input aria-label="Search tickets" value={search} placeholder="Search title, description or assignee" type="search" onChange={event => this.applyFilters(event.target.value)} /></div>{error ? <div className="form-alert" role="alert">{error} <button type="button" className="inline-button" onClick={this.getTickets}>Retry</button></div> : loading ? <div className="empty-state">Loading tickets…</div> : data.length === 0 ? <div className="empty-state">No tickets match your search or filter.</div> : <div className="table-scroll"><table className="ticket-table"><thead><tr><th>Ticket</th><th>Priority</th><th>Assignee</th><th>Status</th><th /></tr></thead><tbody>{data.map(ticket => <tr key={ticket._id}><th scope="row"><Link className="ticket-link" to={`/tickets/${ticket._id}`}>{ticket.name}</Link><span className="ticket-description">{ticket.content}</span></th><td><span className={`priority priority--${ticket.priority || 'medium'}`}>{ticket.priority || 'medium'}</span></td><td>{ticket.assignee || 'Unassigned'}</td><td>{this.statusName(ticket.status)}</td><td><Link className="table-action" to={`/tickets/${ticket._id}`}>View details</Link></td></tr>)}</tbody></table></div>}</div></section>
  }
}
export default ShowTickets
