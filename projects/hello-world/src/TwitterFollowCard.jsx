export function TwitterFollowCrad ({ formatUserName, userName, name, isFollowing}) {
    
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
            <button className='follow-button'>Follow</button>
        </aside>
    </article>
    )
}