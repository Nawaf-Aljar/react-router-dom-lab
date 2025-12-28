import { useState } from "react"
import axios from "axios"
import { useEffect } from "react"
import { Link } from "react-router"

function MailboxList() {

  const [mailboxList, setMailboxList] = useState([])

  async function getMailboxList() {
    const allMailboxes = await axios.get(import.meta.env.VITE_API_URL)
    setMailboxList(allMailboxes.data)
  }
  useEffect(() => { getMailboxList() }, [])
  return (
    <div>
      {mailboxList.map((oneMailbox) =>
        <div>
          <p key={oneMailbox._id}>{oneMailbox.owner}</p>
          <Link to={`/mailboxes/${oneMailbox._id}`}>Details</Link>
        </div>
      )}
    </div>
  )
}

export default MailboxList