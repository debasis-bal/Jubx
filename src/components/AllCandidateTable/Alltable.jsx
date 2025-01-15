import React from 'react'
import CandidateTable from './CandidateTable'
import CompanyTable from './CompanyTable'
import InterviewerTable from './InterviewerTable'

const Alltable = () => {
  return (
    <div
    className='w-full max-w-7xl mx-auto' 
    >
      <CandidateTable />
      <CompanyTable />
      <InterviewerTable />
    </div>
  )
}

export default Alltable
