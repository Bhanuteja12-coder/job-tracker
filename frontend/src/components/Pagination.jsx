export default function Pagination({page, totalPages, onPage}) {
    if (totalPages <= 1)    return null

    return (
        <nav className='pagination' >
            <button disabled={page === 1} onClick={() => onPage(page-1) } >
                previous
            </button>
            <span>
                Page {page} of {totalPages}
            </span>
            <button disabled={page >= totalPages} onClick={() => onPage(page + 1) } >
                Next
            </button>
        </nav>
    )
}