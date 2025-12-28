import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router"

function MailboxForm() {
  const [formData, setFormData] = useState({
    owner: " ",
    size: "small"
  })

  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    const createdMailbox = await axios.post(import.meta.env.VITE_API_URL, formData)
    navigate("/mailboxes")
  }
  function handleChange(event){
    setFormData({...formData, [event.target.name]: event.target.value})
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="owner">Owner: </label>
        <input onChange={handleChange} id="owner" name="owner" value={formData.owner} type="text" />
        <label htmlFor="size">Size: </label>
        <select onChange={handleChange} name="size" id="Size" >
          <option value='small'>Small</option>
          <option value='medium'>Medium</option>
          <option value='large' >Big</option>
        </select>
        <button>Add Mailbox</button>
      </form>
    </div>
  )
}

export default MailboxForm