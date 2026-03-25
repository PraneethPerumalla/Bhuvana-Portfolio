const projects = {
    heading: `Things I've Worked on`,
    list: [
        {
            image: '/assets/projects/serverless_notification.png',
            label: <><a href="https://github.com/Bhuvana6303" target="_blank" rel="noreferrer" style={{ color: "#00d2ff", textDecoration: "underline" }}>GitHub</a> | Feb' 26</>,
            title: 'AI-Based Smart Agriculture Monitoring System',
            description: 'Designed and implemented RESTful APIs using Flask to ingest and process real-time IoT-based soil moisture and temperature data, enabling automated irrigation decision logic. Architected and optimized a relational database schema (SQL) to store and retrieve historical sensor readings for data-driven recommendations. Containerized the backend application using Docker and orchestrated scalable container workloads using Kubernetes with configured Deployments and Services, enabling horizontal scaling, high availability, and monitoring integration.',
            techs: [
                'Python',
                'Flask',
                'SQL',
                'Docker',
                'AWS',
                'Render',
            ]
        },
        {
            image: '/assets/projects/bus_route.png',
            label: <><a href="https://github.com/Bhuvana6303" target="_blank" rel="noreferrer" style={{ color: "#00d2ff", textDecoration: "underline" }}>GitHub</a> | Apr' 25</>,
            title: 'Explore Local - AI-Powered City Guide Web App',
            description: 'Engineered an AI-powered city guide web application providing personalized location-based recommendations. Deployed intelligent filtering and search mechanisms for location-based recommendations. Developed interactive modules for guided tours, a real-time chat assistant, and partnership integrations with local businesses. Supported over 50,000 users and collaborated with 500+ local partners, delivering seamless 24/7 city exploration service.',
            techs: [
                'HTML',
                'CSS',
                'JavaScript',
                'Font Awesome',
                'Google Fonts',
            ]
        },
    ]
}

export default projects