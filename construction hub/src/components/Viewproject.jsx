import React from 'react'
import './Viewproject.css'
function Viewproject() {
  return (
    <div>
        <h1 className='project'>VIEW PROJECT</h1>
        <table className='view'>
            <tr>
                <th>Project name</th>
                <th>Client name</th>
                <th>Project type</th>
                <th>Location</th>
                <th>Year</th>
                <th>Area</th>
                <th>Budget</th>
                <th>project image</th>
            </tr>
            <tr>
                <td>construction</td>
                <td>hanna</td>
                <td>mern</td>
                <td>swaden</td>
                <td>2024</td>
                <td>5000sqt</td>
                <td>500000</td>
                <td>img.src</td>
            </tr>
        </table>
    </div>
  )
}

export default Viewproject