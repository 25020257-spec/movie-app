
function Pagination({ page, totalPages, onChange }) {
    return (
        <div className="pagination" >
            <button className="btn" disabled={page === 1} onClick={() => { onChange(page - 1) }} >Trang trước</button>
            <span className="page-info">Trang {page}/{totalPages}</span>
            <button className="btn" disabled={page === totalPages} onClick={() => { onChange(page + 1) }}>Trang sau</button>
        </div>

    )
}
export default Pagination