import React from "react";
import { Bookmark, BookMarked } from 'lucide-react'

function Card(prop) {
    return (
        <div className="card">

            <div className="top">
                <img src={prop.logo} alt="icon" />
                <button type="button">Save <Bookmark size={15} /> </button>
            </div>

            <div className="center">
                <h3>{prop.company} <span>{prop.posted}</span> </h3>
                <h2>Senior UI/UX Designer</h2>
                <div className='tags'>
                    <h4>{prop.jobType}</h4>
                    <h4>{prop.level}</h4>
                </div>
            </div>

            <div className="bottom">
                <div className='btmDiv'>
                    <h3>{prop.salary}</h3>
                    <p>{prop.location}</p>
                </div>
                <button type='button'>Apply Now</button>
            </div>

        </div>
    )
}

export default Card;

