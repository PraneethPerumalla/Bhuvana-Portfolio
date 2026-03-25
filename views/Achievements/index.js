import React, { useCallback, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import ViewsTitle from '../../components/ViewsTitle';


const AchievementItem = ({ text, index, clinet, via, link, image, tags }) => {
    const isEven = index % 2 === 0;
    
    return (
        <div className={`ai-achievement-row ${isEven ? 'ai-row-reverse' : ''}`}>
            <div className="ai-achievement-content">
                <div className="ai-achievement-via">{clinet} | {via}</div>
                <h3 className="ai-achievement-title">{clinet} Achievement</h3>
                <div className="ai-achievement-description">
                    <p>{text}</p>
                </div>
                {tags && (
                    <div className="ai-achievement-tags">
                        {tags.map((tag, i) => (
                            <span key={i} className="ai-achievement-tag">{tag}</span>
                        ))}
                    </div>
                )}
                {link && (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="ai-achievement-link">
                        View Profile
                    </a>
                )}
            </div>
            <div className="ai-achievement-image-container">
                <div className="ai-browser-frame">
                    <div className="ai-browser-header">
                        <div className="ai-browser-dots">
                            <span className="ai-dot-red"></span>
                            <span className="ai-dot-yellow"></span>
                            <span className="ai-dot-green"></span>
                        </div>
                        <div className="ai-browser-address">{link || 'http://localhost:3000'}</div>
                    </div>
                    {image && <img src={image} alt={clinet} className="ai-achievement-img" />}
                </div>
            </div>
        </div>
    )
}

const Achievements = ({ data: {
    heading,
    list
} }) => {
    return (
        <div className='ai-reviews'>
            <div className='container'>
                <div className='ai-reviews-container'>
                    <ViewsTitle
                        text={heading}
                    />
                </div>
            </div>
            <div className='ai-achievements-list'>
                {(list || []).map((item, i) => (
                    <AchievementItem key={i}
                        index={i}
                        text={item.reivew}
                        clinet={item.clinet}
                        via={item.via}
                        link={item.link}
                        image={item.image}
                        tags={item.tags}
                    />
                ))}
            </div>
        </div>
    )
}

Achievements.propTypes = {}

export default Achievements