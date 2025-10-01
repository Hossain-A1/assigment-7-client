import AboutMe from '@/components/modules/about/AboutMe'
import { Metadata } from 'next'

export const metadata:Metadata ={
title:'About me',
description:""
}
const AboutPage = () => {
  return (
    <div>
      <AboutMe/>
    </div>
  )
}

export default AboutPage