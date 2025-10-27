import React, { Component } from "react";

export class ClassMyCity extends Component {
    constructor(props) {
        super(props);
        this.state = {
            city: {
                title: "Vinnytsia",
                country: "Ukraine",
                founded: 1363,
                description:
                    "Vinnytsia is a picturesque city on the banks of the Southern Bug River, known for its fountains, cozy atmosphere, and welcoming people.",
                photos: [
                    "https://f.discover.ua/city/13/qyerr.jpg",
                    "https://moemisto.ua/img/cache/blog_show_photo/blog/0004/66/29621a187e82764a0a7a3b0665264fb15ebb77ef.jpeg?hash=2020-01-27-16-34-03",
                    "https://karpatium.com.ua/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcmtUIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--404516671298b55ff8e83a16047ddf8f7232a5ed/%D0%B2%D1%96%D0%BD%D0%BD%D0%B8%D1%86%D1%8F%20%D1%86%D1%96%D0%BA%D0%B0%D0%B2%D1%96%20%D0%BC%D1%96%D1%81%D1%86%D1%8F.jpg"
                ]
            }
        };
    }

    render() {
        const { city } = this.state;

        return (
            <div
                style={{
                    background: "#e0f7fa",
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: "30px",
                    color: "#000000ff"
                }}
            >
                <div
                    style={{
                        backgroundColor: "#fff",
                        borderRadius: "10px",
                        padding: "20px",
                        maxWidth: "50%",
                        textAlign: "center"
                    }}
                >
                    <h1 style={{ color: "#00796b" }}>
                        Місто: {city.title}
                    </h1>
                    <h2 style={{ color: "#388e3c" }}>
                        Країна: {city.country}
                    </h2>
                    <p style={{ fontStyle: "italic", color: "#555" }}>
                        Рік заснування: <strong>{city.founded}</strong>
                    </p>
                    <p style={{ fontSize: "18px", marginTop: "10px" }}>
                        {city.description}
                    </p>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            marginTop: "25px",
                            gap: "15px"
                        }}
                    >
                        {city.photos.map((photo, id) => (
                            <img
                                key={id}
                                src={photo}
                                alt={`Фото міста ${city.title}`}
                                width="240"
                                height="160"
                                style={{
                                    borderRadius: "12px",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                                    objectFit: "cover" 
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    }
}