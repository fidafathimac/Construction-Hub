import React from 'react'
import './Viewstaff.css'
function Viewstaff() {
  return (
    <div>
       <h1 className='staff'>VIEW STAFF</h1> 
       <table className='table'>
         <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Email</th>
                <th>Contact number</th>
                <th>Qualification</th>
                <th>Post</th>
                <th>Password</th>
                <th>action</th>
            </tr>
            <tr>
                <td>fathima</td>
                <td>hanna</td>
                <td>hannaa123@gmail</td>
                <td>176756746</td>
                <td>degree</td>
                <td>contatctor</td>
                <td>7857gj</td>
                <td><button>edit</button><button>delete</button></td>
            </tr>
       </table>
    </div>
  )
}

export default Viewstaff