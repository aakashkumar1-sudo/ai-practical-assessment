import React, { Component } from 'react'
import { BrowserRouter as Router, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Landing from './components/Landing'
import Login from './components/Login'
import Register from './components/Register'
import Ticket from './components/Ticket'
import UserProfile from './components/userProfile'
import ShowTickets from './components/TicketShow'
import TicketDetail from './components/TicketDetail'
import './App.css'

class App extends Component {
  render() {
    return (
      <Router>
        <div className="App">
          <Navbar />
          <main className="app-main">
            <Route exact path="/" component={Landing} />
            <Route exact path="/register" component={Register} />
            <Route exact path="/login" component={Login} />
            <Route exact path="/addTicket" component={Ticket} />
            <Route exact path="/tickets" component={ShowTickets} />
            <Route exact path="/tickets/:id" component={TicketDetail} />
            <Route exact path="/userProfile" component={UserProfile} />
          </main>
        </div>
      </Router>
    )
  }
}

export default App
