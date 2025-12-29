import { useState } from 'react'
import './App.css'
import Card from './components/card'
import User from './components/User,'

function App() {
  const [count, setCount] = useState(0)

  
 const jobList = [
    {
      id: 1,
      company: "Amazon",
      logo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
      posted: "5 days ago",
      title: "Senior UI/UX Designer",
      jobType: "Part Time",
      level: "Senior Level",
      salary: "120/hr",
      location: "Mumbai, India"
    },
    {
      id: 2,
      company: "Google",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      posted: "2 days ago",
      title: "Frontend Developer",
      jobType: "Full Time",
      level: "Mid Level",
      salary: "150/hr",
      location: "Bangalore, India"
    },
    {
      id: 3,
      company: "Microsoft",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      posted: "1 week ago",
      title: "React Developer",
      jobType: "Contract",
      level: "Senior Level",
      salary: "140/hr",
      location: "Hyderabad, India"
    },
    {
      id: 4,
      company: "Netflix",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      posted: "3 days ago",
      title: "UI Engineer",
      jobType: "Full Time",
      level: "Senior Level",
      salary: "160/hr",
      location: "Remote"
    },
    {
      id: 5,
      company: "Meta",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg",
      posted: "6 days ago",
      title: "Product Designer",
      jobType: "Part Time",
      level: "Mid Level",
      salary: "130/hr",
      location: "Pune, India"
    },
    {
      id: 6,
      company: "Flipkart",
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Flipkart_logo.svg",
      posted: "4 days ago",
      title: "UX Researcher",
      jobType: "Full Time",
      level: "Junior Level",
      salary: "90/hr",
      location: "Bangalore, India"
    },
    {
      id: 7,
      company: "Infosys",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
      posted: "1 day ago",
      title: "UI Developer",
      jobType: "Full Time",
      level: "Mid Level",
      salary: "100/hr",
      location: "Chennai, India"
    },
    {
      id: 8,
      company: "TCS",
      logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
      posted: "2 weeks ago",
      title: "Web Designer",
      jobType: "Contract",
      level: "Junior Level",
      salary: "80/hr",
      location: "Kolkata, India"
    },
    {
      id: 9,
      company: "Zoho",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Zoho_logo.svg",
      posted: "3 days ago",
      title: "UI Engineer",
      jobType: "Full Time",
      level: "Senior Level",
      salary: "110/hr",
      location: "Chennai, India"
    },
    {
      id: 10,
      company: "Paytm",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/42/Paytm_logo.png",
      posted: "5 days ago",
      title: "UX Designer",
      jobType: "Part Time",
      level: "Mid Level",
      salary: "95/hr",
      location: "Noida, India"
    }
  ];


  return (
      <div className='parent'>
        {jobList.map(function(comp,idx){
            return <div key={idx}>
                     <Card company={comp.company} logo={comp.logo} posted={comp.posted} title={comp.title} jobtype={comp.jobType} level={comp.level} salary={comp.salary} location={comp.location} />
                   </div> 
        })}
      </div>
  )
}

export default App
