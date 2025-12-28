import { Link } from "react-router"

function Navbar() {
  return (
    <div>
        <Link to="/">Homepage</Link>
        <Link to="/mailboxes">Mailboxes</Link>
        <Link to="/mailboxes/new">New Mailbox</Link>
    </div>
  )
}

export default Navbar