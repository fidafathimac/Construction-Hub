import React from 'react'

function Editproject() {
  return (
    <div>
        <h1 className="heading"> Edit PROJECT</h1>

      <form>
        <div className="div1">
          <label htmlFor="pname">Project name</label>
          <input type="text" name="pname" placeholder="Enter project name" />
        </div>

        <div className="div1">
          <label htmlFor="clients">Client name</label>
          <select id="clients" name="clients">
            <option value="hanna">Hanna</option>
            <option value="fida">Fida</option>
            <option value="ishan">Ishan</option>
            <option value="raees">Raees</option>
          </select>
        </div>

        <div className="div1">
          <label htmlFor="ptype">Project type</label>
          <select id="ptype" name="ptype">
            <option value="">Select type</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="industrial">Industrial</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="div1">
          <label htmlFor="locate">Location</label>
          <input type="text" name="locate" placeholder="Enter location" />
        </div>

        <div className="div1">
          <label htmlFor="year">Year</label>
          <input type="number" name="year" placeholder="Enter year" />
        </div>

        <div className="div1">
          <label htmlFor="area">Area</label>
          <input type="text" name="area" placeholder="Enter area" />
        </div>

        <div className="div1">
          <label htmlFor="budget">Budget</label>
          <input type="number" name="budget" placeholder="Enter your budget" />
        </div>

        <div className="div1">
          <label htmlFor="pimage">Project image</label>
          <input type="file" name="pimage" />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>

    
  )
}

export default Editproject