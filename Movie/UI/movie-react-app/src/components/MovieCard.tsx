
import type { Movie } from "../types/Movie";
import { useState } from "react";
import FetchMovieDetails from "./fetchmoviedetails";
import Modal from "./Modal";





const MovieCard = (movie: Movie) => {

    const [showdetails, setshowdetails] = useState<boolean>(false);

    const handleClick = () => {
        setshowdetails(true);

    };

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };


    const closeplot = () => {
        setshowdetails(false);
    }
    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px' }}>
            <h3>{movie.title}</h3>
            <div style={{ display: 'grid', flexWrap: 'wrap' }}><p><strong>Director:</strong> {movie.director}</p></div>
            <p><strong>Release Year:</strong> {movie.releaseYear}</p>
            <p><strong>Genre:</strong> {movie.genre}</p>
             <button  onClick={handleOpenModal}>Click to view more</button>
            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={movie.title}>
                <div>
                <FetchMovieDetails movieId={movie.id} />
                </div>
            </Modal>
            
         

        </div>
    );
};

export default MovieCard;
