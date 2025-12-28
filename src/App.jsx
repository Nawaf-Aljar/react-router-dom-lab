import NavBar from "./components/NavBar/NavBar"
import MailboxForm from "./components/pages/MailboxForm/MailboxForm"
import MailboxList from "./components/pages/MailboxList/MailboxList"
import MailboxDetails from "./components/pages/MailboxDetails/MailboxDetails"
import { Route, Routes } from "react-router"

function App() {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path="/" element={<main><h1>Post Office</h1></main>} />
        <Route path="/mailboxes" element={<MailboxList />} />
        <Route path="/mailboxes/new" element={<MailboxForm />} />
        <Route path="/mailboxes/:id" element={<MailboxDetails />} />
        <Route path="*" element={<h1>404 Page not found</h1>} />
      </Routes>
    </div>
  )
}

export default App