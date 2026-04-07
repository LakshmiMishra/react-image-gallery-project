import React, { Component } from "react";
import './ImageCard.css';

const imagesData = [
  { id: 1, src: "https://picsum.photos/id/1025/300", category: "animals" },
  { id: 2, src: "https://picsum.photos/id/1018/300", category: "nature" },
  { id: 3, src: "https://picsum.photos/id/237/300", category: "animals" },
  { id: 4, src: "https://picsum.photos/id/1043/300", category: "nature" },
  { id: 5, src: "https://picsum.photos/id/1035/300", category: "city" },
  { id: 6, src: "https://picsum.photos/id/1050/300", category: "city" },
  { id: 7, src: "https://picsum.photos/id/1062/300", category: "nature" },
  { id: 8, src: "https://picsum.photos/id/1074/300", category: "animals" },
  { id: 9, src: "https://picsum.photos/id/1084/300", category: "city" },
  { id: 10, src: "https://picsum.photos/id/109/300", category: "nature" },
  { id: 11, src: "https://picsum.photos/id/110/300", category: "animals" },
  { id: 12, src: "https://picsum.photos/id/111/300", category: "city" }
];

class ImageFilterDropdown extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedCategory: "all"
    };
  }

  handleCategoryChange = (event) => {
    this.setState({
      selectedCategory: event.target.value
    });
  };

  getFilteredImages = () => {
    const { selectedCategory } = this.state;

    if (selectedCategory === "all") {
      return imagesData;
    }

    return imagesData.filter(
      (img) => img.category === selectedCategory
    );
  };

  render() {
    const filteredImages = this.getFilteredImages();

    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Image Filter using Dropdown (Class Component)</h2>

        {/* Dropdown */}
        <select onChange={this.handleCategoryChange}>
          <option value="all">All</option>
          <option value="animals">Animals</option>
          <option value="nature">Nature</option>
          <option value="city">City</option>
        </select>

        {/* Image Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "10px",
            marginTop: "20px"
          }}
        >
          {filteredImages.map((img) => (
            <img
              key={img.id}
              src={img.src}
              alt={img.category}
              style={{ width: "100%", borderRadius: "10px" }}
            />
          ))}
        </div>
      </div>
    );
  }
}

export default ImageFilterDropdown;
