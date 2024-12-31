import React from 'react'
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
        <Footer />
    </div>
  )
}

export default Hompage
