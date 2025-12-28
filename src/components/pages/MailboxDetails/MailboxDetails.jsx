import {useState} from 'react'
import { useParams } from 'react-router'
import axios from 'axios'
import { useEffect } from 'react'
import { Spin } from 'antd';

function MailboxDetails() {
  const [mailbox, setMailbox] = useState(null)
  const {id} = useParams()

  async function getMailbox(){
    const foundMailbox = await axios.get(import.meta.env.VITE_API_URL + `/${id}`)
    setMailbox(foundMailbox.data)
  }
  useEffect(() => {getMailbox()},[])

  return (
    <div>
      <h1>Mailbox Details</h1>
      {mailbox ? (<>
      <h2>Owner: {mailbox.owner}</h2>
      <p>Size: {mailbox.size}</p>
      </>):<Spin/>}
    </div>
  )
}

export default MailboxDetails