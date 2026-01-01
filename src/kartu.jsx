import React from 'react'
import { Card } from 'react-bootstrap'

function kartu ({ judul, deskripsi }) {
    return(
        <Card style={{ width: '30%' }}>
            <Card.Body>
                <Card.Title>{judul}</Card.Title>
                <Card.Text>
                    {deskripsi}
                </Card.Text>
            </Card.Body>
        </Card>
    )
}
