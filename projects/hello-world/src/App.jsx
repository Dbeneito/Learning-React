import React from 'react'
import './App.css'
import { TwitterFollowCrad } from './TwitterFollowCard.jsx'

export function App () {

    const format = (userName) => `@${userName}`

    return (
        <div className='App'>
            <TwitterFollowCrad 
                formatUserName={format} 
                userName="midudev" 
                name="Miguel Ángel Durán" />

            <TwitterFollowCrad 
                formatUserName={format} 
                userName="ibaillanos" 
                name="Ibai Llanos"/>
            
            <TwitterFollowCrad 
                formatUserName={format} 
                userName="kingsleague" 
                name="Kings League" />
        </div>
    )
}