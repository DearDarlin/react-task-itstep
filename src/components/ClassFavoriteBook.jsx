import React, { Component } from "react";

export class ClassFavoriteBook extends Component {
  constructor(props) {
    super(props);
    this.state = {
      book: {
        title: "Dracula",
        author: "Bram Stoker",
        genre: "Gothic Horror",
        page: 509,
        reviews: [
          "A timeless gothic masterpiece with incredible atmosphere!",
          "Chilling and beautifully written — one of the best horror novels ever.",
          "The suspense and tension kept me hooked until the end.",
        ],
        photos: [
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2MoUC7ywJgz-TPlV4jvMlW2mBjLo5IhOs0g&s",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPyHpm_C9YaWiNLIySIW-EiOv6Q_H2wDnILQ&s",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2MoUC7ywJgz-TPlV4jvMlW2mBjLo5IhOs0g&s",
        ],
      },
    };
  }

  render() {
    const { book } = this.state;
    return (
      <div
        style={{
          background: "#da767cff",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "30px",
          color: "#000000ff",
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "10px",
            padding: "20px",
            maxWidth: "80%",
            textAlign: "center",
          }}
        >
          <h1 style={{ color: "#79000eff" }}>
            Book: {book.title}
          </h1>
          <h2 style={{ color: "#953841ff" }}>
            Author: {book.author}
          </h2>
          <p style={{ fontStyle: "italic", color: "#555", margin: "10px 0" }}>
            Genre: {book.genre} | Pages: {book.page}
          </p>

          <div style={{ margin: "25px 0", textAlign: "left" }}>
            <h3
              style={{
                color: "#79000eff",
                borderBottom: "1px solid #eee",
                paddingBottom: "5px",
              }}
            >
              Reviews:
            </h3>
            <ul style={{ listStyleType: "none", padding: 0 }}>
              {book.reviews.map((review, id) => (
                <li
                  key={id}
                  style={{
                    marginBottom: "10px",
                    padding: "8px",
                    background: "#f9f9f9",
                    borderRadius: "5px",
                  }}
                >
                  "{review}"
                </li>
              ))}
            </ul>
          </div>

          <h3
            style={{
              color: "#79000eff",
              marginTop: "25px",
              borderBottom: "1px solid #eee",
              paddingBottom: "5px",
            }}
          >
            Images:
          </h3>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "15px",
              gap: "15px",
            }}
          >
            {book.photos.map((photo, id) => (
              <img
                key={id}
                src={photo}
                alt={"Book"}
                width="130"
                height="160"
                style={{
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  objectFit: "cover",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
}