import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function UploadPainting() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        const painting = {
            title: form.paintingTitle.value,
            artist: form.artistName.value,
            category: form.category.value,
            price: form.price.value,
        };

        const oldList = JSON.parse(localStorage.getItem('myPaintings')) || [];
        oldList.push(painting);
        localStorage.setItem('myPaintings', JSON.stringify(oldList));

        navigate('/paintings');
    };

    return (
        <>
            <Header />

            <div className="auth-page">
                <div className="auth-card">
                    <h2>Upload a Painting</h2>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input type="text" name="paintingTitle" placeholder="Painting Title" required />
                        <input type="text" name="artistName" placeholder="Artist Name" required />
                        <select name="category">
                            <option>Abstract</option>
                            <option>Portrait</option>
                            <option>Landscape</option>
                            <option>Pop Art</option>
                            <option>Cubism</option>
                            <option>Madhubani</option>
                        </select>
                        <input type="number" name="price" placeholder="Price in ₹" required />
                        <input type="file" name="image" placeholder="Upload image"/>
                        <button type="submit">Upload Painting</button>
                    </form>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default UploadPainting;