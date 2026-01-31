import React from 'react';
import './projectstyle.css'
import AdminNav from './navbar';
import AdminSidebar from './sidebar';

function ProjectPage() {
  return (
    <div>
    <AdminNav/>
          <div style={{ display: 'flex' }}>
    <AdminSidebar/> 
      <div className='forrflex'>
      <div className='formm-reg'>
      <h1 className="heading"> add PROJECT</h1>

      <form>
        <div className="div1">
          <label htmlFor="pname">Project name</label>
          <input type="text" name="pname" />
        </div>

        <div className="div1">
          <label htmlFor="clients">Client name</label>
          <select id="clients" name="clients">
            <option value="hanna">Hanna</option>
            <option value="fida">Fida</option>
            <option value="ishan">Ishan</option>
            <option value="raees">Raees</option>
          </select><br></br><br></br>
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
          <input type="text" name="locate"/>
        </div>

        <div className="div1">
          <label htmlFor="year">Year</label>
          <input type="text" name="year" />
        </div>

        <div className="div1">
          <label htmlFor="area">Area</label>
          <input type="text" name="area" />
        </div>

        <div className="div1">
          <label htmlFor="budget">Budget</label>
          <input type="number" name="budget" />
        </div>

        <div className="div1">
          <label htmlFor="pimage">Project image</label>
          <input type="file" name="pimage" />
        </div>
        <div className='btn1'>
        <button type="submit">Submit</button>
        </div>
      </form>
      </div>
    </div>
    </div>
    </div>
  );
}

export default ProjectPage;
