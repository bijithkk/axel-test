import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import styles from "./Pagination.module.scss";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={styles.paginationContainer}>
      {/* Previous Button */}
      <button
        className={`${styles.pageButton} ${currentPage === 1 ? styles.disabled : ""}`}
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
      >
        <FaArrowLeft size={12} />
        <span>Previous</span>
      </button>

      {/* Page Numbers */}
      <div className={styles.pageNumbers}>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`${styles.pageNumber} ${
              currentPage === page ? styles.active : ""
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        className={`${styles.pageButton} ${
          currentPage === totalPages ? styles.disabled : ""
        }`}
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
      >
        <span>Next</span>
        <FaArrowRight size={12} />
      </button>
    </div>
  );
};

export default Pagination;