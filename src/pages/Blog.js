import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Blog() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Kalakriti Blog</h1>
                <p>Stories, tips and news from the art world.</p>
            </div>

            <div className="pg-row">
                <div className="pg-card">
                    <h3>5 Tips to Style a Wall with Art</h3>
                    <p>Simple ideas to make any room look better.</p>
                </div>
                <div className="pg-card">
                    <h3>Meet the Artist: Meera Joshi</h3>
                    <p>Her journey from a small studio to online fame.</p>
                </div>
                <div className="pg-card">
                    <h3>Why Original Art Matters</h3>
                    <p>The difference between a print and an original.</p>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Blog;