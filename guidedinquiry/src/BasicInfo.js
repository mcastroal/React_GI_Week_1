import React from 'react'

class BasicInfo extends React.Component {
    render() {
        const { name, phone, dob } = this.props.person;
    
        return (
            <div className="person-card">
                <h1>{name}</h1>
                <p>Phone: {phone}</p>
                <p>Date of Birth: {dob}</p>
            </div>
        );
    }
}

export default BasicInfo;