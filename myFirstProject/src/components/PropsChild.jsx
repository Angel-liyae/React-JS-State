import React from 'react'


const firstBox = {
    width: "300px",
    height: "300px",
    backgroundColor: "skybule",
    borderRadius: "5px",
    border: "2px solid black",
    textAlign: "center",
    display: "flex",
    flexDirection: "column", 
    justifyContent: "end"
}

const center = {
    margin: "50px",
    display: "flex",
    justifyContent: "center"
}

const pic1={
    width: "300px",
    height: "163px",

}
function PropsChild(props) {

    return (
        <>
            <div style={center}>
                <div style={firstBox}>
                    <img src={props.share} style={pic1} />
                    <h2>Beautiful Landscape</h2>
                    <p>A stunning view of the mountains during sunset.</p>
                </div>
                <div style={{padding: "10px"}}></div>
                <div style={firstBox}>
                    <img src={props.share1} style={pic1}/>
                    <h2>City Light</h2>
                    <p>The bustling city at night, with lights shining bright.</p>
                </div>
            </div>
        </>

    )
}

export default PropsChild