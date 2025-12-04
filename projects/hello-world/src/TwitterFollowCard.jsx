import {useState} from 'react'
export function TwitterFollowCrad ({ formatUserName, userName, name,}) {
    const [isFollowing, setIsFollowing] = useState(false)

    const text = isFollowing ? 'Following' : 'Follow'
    const buttonClassName = isFollowing ? 'follow-button is-following' : 'follow-button'

    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }

    return (
        <article className='tw-followCard'> 
        <header className='tw-followCard-header'>
            <img className='fc-avatar' src={`https://unavatar.io/${userName}`} alt="Profile Photo" />
            <div className='fc-info'>
                <strong>{name}</strong>
                <span className='fc-userName'>{formatUserName(userName)}</span>
            </div>
        </header>
        <aside>
            <button className= {buttonClassName} onClick={handleClick}>{text}</button>
        </aside>
    </article>
    )
}