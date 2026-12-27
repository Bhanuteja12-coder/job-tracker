import {STATUSES} from '../constants'
import {useRef} from 'react'

export default function Filters({search, status, ordering, onSearch, onStatus, onClear, onOrdering}) {
    const searchRef = useRef(null)

    function handleClear() {
        onClear()
        searchRef.current.focus()
    }
    
    return (
        <div className='card filters'>
            <input ref={searchRef} type='search' aria-label='search' value={search} 
            placeholder='search company, role or location' onChange={(e) => onSearch(e.target.value)} />
            <select aria-label='filter by status' value={status} onChange={(e) => onStatus(e.target.value)} >
                <option value=''>All Statuses</option>
                {STATUSES.map((s) => <option key={s} value={s} > {s} </option> )}
            </select>
            <select aria-label='sort' value={ordering} onChange={(e) => onOrdering(e.target.value)} >
                <option value='newest' >newest first</option>
                <option value='oldest' >oldest first</option>
                <option value='company' >company A-Z</option>
                <option value='-company' >company Z-A</option>
            </select>
            <button type='button' className='secondary' onClick={handleClear} >
                Clear
            </button>
        </div>
    )
}