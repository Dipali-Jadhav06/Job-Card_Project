import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {

  return (
    <div>
        <div className="card">
                <div className="top">
        
                      <img src={props.brandLogo} alt="" />
                      <button>Save <Bookmark size={14} /></button>
                </div>
                <div className="center">
                  <h3>{props.company}<span>{props.datePosted}</span></h3>
                  <h2>{props.post}</h2>
                  <div>
                    <h5>{props.tag1}</h5>
                    <h5>{props.tag2}</h5>
                  </div>
                </div>
                <hr />
                <div className="bottom">
                      <div>
                        <h3>{props.salary}</h3>
                        <p>{props.location}</p>
                      </div>
                      <button>Apply Now</button>
                </div>
              </div>
    </div>
  )
}

export default Card
