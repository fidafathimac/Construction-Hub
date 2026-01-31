import React from 'react'
import './Viewclient.css'
function Viewclient() {
  return (
    <div>
        <h1 className='heading'>VIEW CLIENT</h1>
        <table className='view'>
            <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Place</th>
                <th>Email</th>
                <th>Contact number</th>
                <th>Password</th>
                <th>Profile photo</th>
            </tr>
            <tr>
                <td>fathima</td>
                <td>hanna</td>
                <td>chelannur</td>
                <td>hannaa123@gmail</td>
                <td>123456y</td>
                <td>img.123</td>
            </tr>
        </table>
    </div>
  )
}

export default Viewclient