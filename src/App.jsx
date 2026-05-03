// import React from 'react'

import MainPage from "./components/page-1/MainPage"

const App = () => {

  const dataObj = [{
    img:'https://plus.unsplash.com/premium_photo-1661590863910-69abf33b8f3f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate earum, impedit laborum officia accusamus eum eius debitis sequi quam libero.',
    button:'Lorem' 
  },
{
    img:'https://images.unsplash.com/photo-1555421689-43cad7100750?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
    title:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate earum, impedit laborum officia accusamus eum eius debitis sequi quam libero.',
    button:'ipsum'
  },
{
    img:'https://images.unsplash.com/photo-1566740640197-42d019def94b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D',
    title:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate earum, impedit laborum officia accusamus eum eius debitis sequi quam libero.',
    button:'dolor'
  },
{
    img:'https://plus.unsplash.com/premium_photo-1663045933286-fcc57e33fae5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM2fHx8ZW58MHx8fHx8',
    title:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate earum, impedit laborum officia accusamus eum eius debitis sequi quam libero.',
    button:'sit'
  }]

  return (
    <div>
      <MainPage userData={dataObj} />
    </div>
  )
}

export default App
