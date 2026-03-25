import React from 'react'
import PropTypes from 'prop-types'
import ViewsTitle from '../../components/ViewsTitle';

const EducationItem = ({ institution, degree, field, grade, location, duration, index }) => {
    return (
        <div className='ai-education-item' data-aos="fade-up" data-aos-delay={index * 100}>
            <div className='ai-education-timeline-dot' />
            <div className='ai-education-card'>
                <div className='ai-education-card-header'>
                    <div className='ai-education-card-left'>
                        <h3 className='ai-education-institution'>{institution}</h3>
                        <div className='ai-education-degree'>{degree}</div>
                        {field && <div className='ai-education-field'>{field}</div>}
                        <div className='ai-education-grade'>{grade}</div>
                    </div>
                    <div className='ai-education-card-right'>
                        <div className='ai-education-location'>{location}</div>
                        <div className='ai-education-duration'>{duration}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const Education = ({ data: {
    heading,
    list
} }) => {
    return (
        <div className='ai-education'>
            <div className='container'>
                <div className='ai-education-container'>
                    <ViewsTitle
                        text={heading}
                    />
                    <div className='ai-education-timeline'>
                        {(list || []).map((item, i) => (
                            <EducationItem
                                key={i}
                                index={i}
                                institution={item.institution}
                                degree={item.degree}
                                field={item.field}
                                grade={item.grade}
                                location={item.location}
                                duration={item.duration}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

Education.propTypes = {}

export default Education
