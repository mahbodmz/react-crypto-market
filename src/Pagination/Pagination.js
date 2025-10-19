import React from "react";
import './Pagination.css'
const Pagination = ({ pageCounts, activePageNumber, onPageChange }) => {

    const handleClick = (pageNumber) => {
        onPageChange(pageNumber);
    }
    return (
        pageCounts > 1 && (
            <div className="pagination-wrapper">
                <ul className="Pagination">
                    {new Array(pageCounts).fill(0).map((item, index) => {
                        const pageNumber = index + 1;
                        return (
                            <li key={index} className={activePageNumber === index + 1 ? 'active' : ''}>
                                <button onClick={() => handleClick(pageNumber)}>{index + 1}</button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        )
    );

}
export default Pagination