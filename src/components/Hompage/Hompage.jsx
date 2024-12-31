import React from 'react'
<<<<<<< HEAD
import Faq from './Faq'
import Testimonial from './Testimonial'
import Analytics from './Analytics'
import Footer from './Footer'
import CandidateProfile from '../AllProfile/CandidateProfile'
const Hompage = () => {
  return (
    <div>
       {/* <Testimonial/>
       <Analytics />
        <Faq /> */}
        <CandidateProfile />
=======
 import Testimonial from './Testimonial'
import FAQs from './Faq'
import CollabLogos from './CollabLogo'
import Footer from './Footer'
import Analytics from './Analytics'
import NewsLetters from './Newsletters'
import Pricing from './Pricing'
import Steps3 from './Steps3'
 const Hompage = () => {
  return (
    <div>
        <Analytics/>
       <CollabLogos/>
       <Steps3/>
       <Pricing/>
       <FAQs/>
       <NewsLetters/>
>>>>>>> 7eee2cd84e7df4e8fa52ed1c69ffe89330ba25b8
        <Footer />
    </div>
  )
}

export default Hompage
